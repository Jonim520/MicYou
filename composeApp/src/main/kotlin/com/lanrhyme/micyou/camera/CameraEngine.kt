package com.lanrhyme.micyou.camera

import android.content.Context
import android.graphics.ImageFormat
import android.hardware.camera2.CameraCaptureSession
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraDevice
import android.hardware.camera2.CameraManager
import android.hardware.camera2.CaptureRequest
import android.media.ImageReader
import android.media.Image
import android.os.Handler
import android.os.HandlerThread
import android.util.Log
import android.view.Surface
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageProxy
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.core.content.ContextCompat
import androidx.lifecycle.LifecycleOwner
import com.google.common.util.concurrent.ListenableFuture
import com.lanrhyme.micyou.network.VideoPacketMessage
import com.lanrhyme.micyou.network.VideoPacketMessageOrdered
import com.lanrhyme.micyou.util.Logger
import java.io.ByteArrayOutputStream
import java.nio.ByteBuffer
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import java.util.concurrent.atomic.AtomicBoolean
import java.util.concurrent.atomic.AtomicInteger

/**
 * Camera engine for capturing and encoding video frames
 */
class CameraEngine {
    companion object {
        private const val TAG = "CameraEngine"
        private const val DEFAULT_WIDTH = 640
        private const val DEFAULT_HEIGHT = 480
        private const val DEFAULT_FPS = 15
        private const val JPEG_QUALITY = 70
    }

    private var cameraProvider: ProcessCameraProvider? = null
    private var cameraExecutor: ExecutorService = Executors.newSingleThreadExecutor()
    private var cameraDevice: CameraDevice? = null
    private var captureSession: CameraCaptureSession? = null
    private var imageReader: ImageReader? = null
    private var cameraThread: HandlerThread? = null
    private var cameraHandler: Handler? = null

    private val isRunning = AtomicBoolean(false)
    private val sequenceNumber = AtomicInteger(0)

    private var width: Int = DEFAULT_WIDTH
    private var height: Int = DEFAULT_HEIGHT
    private var fps: Int = DEFAULT_FPS
    private var jpegQuality: Int = JPEG_QUALITY

    private var onVideoPacketCallback: ((VideoPacketMessageOrdered) -> Unit)? = null

    /**
     * Initialize camera engine
     */
    fun initialize(context: Context) {
        val cameraProviderFuture = ProcessCameraProvider.getInstance(context)
        cameraProviderFuture.addListener({
            cameraProvider = cameraProviderFuture.get()
            Logger.i(TAG, "Camera provider initialized")
        }, ContextCompat.getMainExecutor(context))
    }

    /**
     * Start camera capture
     */
    fun start(
        lifecycleOwner: LifecycleOwner,
        width: Int = DEFAULT_WIDTH,
        height: Int = DEFAULT_HEIGHT,
        fps: Int = DEFAULT_FPS,
        jpegQuality: Int = JPEG_QUALITY,
        onVideoPacket: (VideoPacketMessageOrdered) -> Unit
    ) {
        if (isRunning.get()) {
            Logger.w(TAG, "Camera already running")
            return
        }

        this.width = width
        this.height = height
        this.fps = fps
        this.jpegQuality = jpegQuality
        this.onVideoPacketCallback = onVideoPacket

        isRunning.set(true)
        sequenceNumber.set(0)

        startCamera(lifecycleOwner)
        Logger.i(TAG, "Camera started: ${width}x${height} @ ${fps}fps, quality=$jpegQuality")
    }

    /**
     * Stop camera capture
     */
    fun stop() {
        if (!isRunning.get()) {
            return
        }

        isRunning.set(false)
        cameraProvider?.unbindAll()
        imageReader?.close()
        imageReader = null
        captureSession?.close()
        captureSession = null
        cameraDevice?.close()
        cameraDevice = null
        cameraThread?.quitSafely()
        cameraThread = null
        cameraHandler = null

        Logger.i(TAG, "Camera stopped")
    }

    /**
     * Set video packet callback
     */
    fun setOnVideoPacketCallback(callback: (VideoPacketMessageOrdered) -> Unit) {
        this.onVideoPacketCallback = callback
    }

    private fun startCamera(lifecycleOwner: LifecycleOwner) {
        val cameraProvider = cameraProvider ?: run {
            Logger.e(TAG, "Camera provider not initialized")
            return
        }

        val cameraSelector = CameraSelector.DEFAULT_BACK_CAMERA

        val imageAnalysis = ImageAnalysis.Builder()
            .setTargetResolution(android.util.Size(width, height))
            .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
            .setOutputImageFormat(ImageAnalysis.OUTPUT_IMAGE_FORMAT_YUV_420_888)
            .build()

        imageAnalysis.setAnalyzer(cameraExecutor) { imageProxy ->
            processImage(imageProxy)
        }

        val preview = Preview.Builder()
            .build()

        try {
            cameraProvider.unbindAll()
            cameraProvider.bindToLifecycle(
                lifecycleOwner,
                cameraSelector,
                preview,
                imageAnalysis
            )
            Logger.i(TAG, "Camera bound to lifecycle")
        } catch (e: Exception) {
            Logger.e(TAG, "Failed to bind camera to lifecycle", e)
            isRunning.set(false)
        }
    }

    private fun processImage(imageProxy: ImageProxy) {
        try {
            if (!isRunning.get()) {
                imageProxy.close()
                return
            }

            val buffer = imageProxy.toJpegBuffer()
            val timestamp = System.currentTimeMillis()
            val seqNum = sequenceNumber.getAndIncrement()

            val videoPacket = VideoPacketMessage(
                buffer = buffer,
                width = imageProxy.width,
                height = imageProxy.height,
                timestamp = timestamp,
                isKeyFrame = true // JPEG frames are always key frames
            )

            val orderedPacket = VideoPacketMessageOrdered(
                sequenceNumber = seqNum,
                videoPacket = videoPacket,
                timestamp = timestamp
            )

            onVideoPacketCallback?.invoke(orderedPacket)
        } catch (e: Exception) {
            Logger.e(TAG, "Error processing image", e)
        } finally {
            imageProxy.close()
        }
    }

    private fun ImageProxy.toJpegBuffer(): ByteArray {
        val yBuffer = planes[0].buffer
        val uBuffer = planes[1].buffer
        val vBuffer = planes[2].buffer

        val ySize = yBuffer.remaining()
        val uSize = uBuffer.remaining()
        val vSize = vBuffer.remaining()

        val nv21 = ByteArray(ySize + uSize + vSize)

        // Y plane
        yBuffer.get(nv21, 0, ySize)

        // U and V planes (NV21 format: VUVUVU...)
        var uvIndex = ySize
        for (i in 0 until uSize) {
            nv21[uvIndex++] = vBuffer.get()
            nv21[uvIndex++] = uBuffer.get()
        }

        // Convert NV21 to JPEG
        val outputStream = ByteArrayOutputStream()
        val yuvImage = android.graphics.YuvImage(
            nv21,
            ImageFormat.NV21,
            width,
            height,
            null
        )

        yuvImage.compressToJpeg(
            android.graphics.Rect(0, 0, width, height),
            jpegQuality,
            outputStream
        )

        return outputStream.toByteArray()
    }

    /**
     * Release resources
     */
    fun release() {
        stop()
        cameraExecutor.shutdown()
        cameraProvider = null
        Logger.i(TAG, "Camera engine released")
    }
}
