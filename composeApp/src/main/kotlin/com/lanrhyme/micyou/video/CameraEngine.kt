package com.lanrhyme.micyou.video

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.graphics.ImageFormat
import android.hardware.camera2.CameraAccessException
import android.hardware.camera2.CameraCaptureSession
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraDevice
import android.hardware.camera2.CameraManager
import android.hardware.camera2.CaptureRequest
import android.media.ImageReader
import android.os.Handler
import android.os.HandlerThread
import android.util.Size
import androidx.core.content.ContextCompat
import com.lanrhyme.micyou.util.ContextHelper
import com.lanrhyme.micyou.util.Logger
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.channels.Channel
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import java.util.concurrent.Semaphore
import java.util.concurrent.TimeUnit

enum class VideoFrameFormat(val value: Int) {
    JPEG(0);

    companion object {
        fun fromValue(value: Int): VideoFrameFormat = values().firstOrNull { it.value == value } ?: JPEG
    }
}

data class VideoFrame(
    val frameData: ByteArray,
    val width: Int,
    val height: Int,
    val format: VideoFrameFormat,
    val timestamp: Long
)

class CameraEngine {
    private val _isCameraRunning = MutableStateFlow(false)
    val isCameraRunning: Flow<Boolean> = _isCameraRunning

    private val _lastError = MutableStateFlow<String?>(null)
    val lastError: Flow<String?> = _lastError

    var frameChannel: Channel<VideoFrame>? = null
        private set

    private var cameraJob: Job? = null
    private val startStopMutex = Mutex()

    private var cameraDevice: CameraDevice? = null
    private var captureSession: CameraCaptureSession? = null
    private var imageReader: ImageReader? = null
    private var backgroundThread: HandlerThread? = null
    private var backgroundHandler: Handler? = null
    private var cameraOpenCloseLock = Semaphore(1)

    private var targetWidth = 640
    private var targetHeight = 480
    private var targetFps = 15
    private var useFrontCamera = true

    private var frameSequence = 0

    fun setConfig(width: Int, height: Int, fps: Int, frontCamera: Boolean) {
        targetWidth = width
        targetHeight = height
        targetFps = fps
        useFrontCamera = frontCamera
        Logger.d("CameraEngine", "Config updated: ${width}x${height} @ ${fps}fps, front=$frontCamera")
    }

    suspend fun start(): Boolean {
        return startStopMutex.withLock {
            if (_isCameraRunning.value) {
                Logger.w("CameraEngine", "Camera already running")
                return@withLock true
            }

            val context = ContextHelper.getContext()
            if (context == null) {
                _lastError.value = "Context not available"
                return@withLock false
            }

            if (ContextCompat.checkSelfPermission(context, Manifest.permission.CAMERA) != PackageManager.PERMISSION_GRANTED) {
                _lastError.value = "Camera permission not granted"
                Logger.e("CameraEngine", "Camera permission not granted")
                return@withLock false
            }

            frameChannel = Channel(Channel.RENDEZVOUS)
            frameSequence = 0

            val job = CoroutineScope(Dispatchers.IO).launch {
                try {
                    startCamera(context)
                    _isCameraRunning.value = true
                    _lastError.value = null
                    Logger.i("CameraEngine", "Camera started successfully")
                } catch (e: Exception) {
                    Logger.e("CameraEngine", "Failed to start camera", e)
                    _lastError.value = e.message ?: "Failed to start camera"
                    _isCameraRunning.value = false
                    frameChannel?.close()
                    frameChannel = null
                }
            }

            cameraJob = job
            delay(500)
            _isCameraRunning.value
        }
    }

    suspend fun stop() {
        startStopMutex.withLock {
            if (!_isCameraRunning.value && cameraJob == null) {
                return@withLock
            }

            Logger.d("CameraEngine", "Stopping camera...")
            closeCamera()
            cameraJob?.cancel()
            cameraJob = null
            frameChannel?.close()
            frameChannel = null
            _isCameraRunning.value = false
            Logger.i("CameraEngine", "Camera stopped")
        }
    }

    private fun startBackgroundThread() {
        backgroundThread = HandlerThread("CameraBackground").also {
            it.start()
            backgroundHandler = Handler(it.looper)
        }
    }

    private fun stopBackgroundThread() {
        backgroundThread?.quitSafely()
        try {
            backgroundThread?.join()
            backgroundThread = null
            backgroundHandler = null
        } catch (e: InterruptedException) {
            Logger.e("CameraEngine", "Failed to stop background thread", e)
        }
    }

    private fun startCamera(context: Context) {
        startBackgroundThread()

        val cameraManager = context.getSystemService(Context.CAMERA_SERVICE) as CameraManager
        val cameraId = findCameraId(cameraManager) ?: throw Exception("No suitable camera found")

        if (!cameraOpenCloseLock.tryAcquire(2500, TimeUnit.MILLISECONDS)) {
            throw RuntimeException("Time out waiting to lock camera opening.")
        }

        try {
            val characteristics = cameraManager.getCameraCharacteristics(cameraId)
            val sizes = characteristics.get(CameraCharacteristics.SCALER_STREAM_CONFIGURATION_MAP)
                ?.getOutputSizes(ImageFormat.JPEG)

            val optimalSize = chooseOptimalSize(sizes ?: emptyArray(), targetWidth, targetHeight)
            Logger.d("CameraEngine", "Chosen size: ${optimalSize.width}x${optimalSize.height}")

            imageReader = ImageReader.newInstance(
                optimalSize.width,
                optimalSize.height,
                ImageFormat.JPEG,
                2
            ).apply {
                setOnImageAvailableListener({ reader ->
                    val image = reader.acquireLatestImage()
                    if (image != null) {
                        try {
                            val buffer = image.planes[0].buffer
                            val bytes = ByteArray(buffer.remaining())
                            buffer.get(bytes)

                            val frame = VideoFrame(
                                frameData = bytes,
                                width = image.width,
                                height = image.height,
                                format = VideoFrameFormat.JPEG,
                                timestamp = System.currentTimeMillis()
                            )

                            frameSequence++
                            frameChannel?.trySend(frame)
                        } catch (e: Exception) {
                            Logger.w("CameraEngine", "Error processing frame: ${e.message}")
                        } finally {
                            image.close()
                        }
                    }
                }, backgroundHandler)
            }

            cameraManager.openCamera(cameraId, object : CameraDevice.StateCallback() {
                override fun onOpened(camera: CameraDevice) {
                    cameraOpenCloseLock.release()
                    cameraDevice = camera
                    createCameraPreviewSession(camera, optimalSize)
                }

                override fun onDisconnected(camera: CameraDevice) {
                    cameraOpenCloseLock.release()
                    camera.close()
                    cameraDevice = null
                    _isCameraRunning.value = false
                    Logger.w("CameraEngine", "Camera disconnected")
                }

                override fun onError(camera: CameraDevice, error: Int) {
                    cameraOpenCloseLock.release()
                    camera.close()
                    cameraDevice = null
                    _isCameraRunning.value = false
                    _lastError.value = "Camera error: $error"
                    Logger.e("CameraEngine", "Camera error: $error")
                }
            }, backgroundHandler)
        } catch (e: CameraAccessException) {
            cameraOpenCloseLock.release()
            throw e
        } catch (e: SecurityException) {
            cameraOpenCloseLock.release()
            throw e
        }
    }

    private fun createCameraPreviewSession(camera: CameraDevice, size: Size) {
        try {
            val readerSurface = imageReader?.surface ?: return

            val captureRequestBuilder = camera.createCaptureRequest(CameraDevice.TEMPLATE_PREVIEW).apply {
                addTarget(readerSurface)
                set(CaptureRequest.CONTROL_MODE, CaptureRequest.CONTROL_MODE_AUTO)
            }

            camera.createCaptureSession(
                listOf(readerSurface),
                object : CameraCaptureSession.StateCallback() {
                    override fun onConfigured(session: CameraCaptureSession) {
                        captureSession = session
                        try {
                            session.setRepeatingRequest(
                                captureRequestBuilder.build(),
                                null,
                                backgroundHandler
                            )
                            Logger.d("CameraEngine", "Camera preview session started")
                        } catch (e: CameraAccessException) {
                            Logger.e("CameraEngine", "Failed to start repeating request", e)
                        }
                    }

                    override fun onConfigureFailed(session: CameraCaptureSession) {
                        Logger.e("CameraEngine", "Camera session configuration failed")
                        _lastError.value = "Camera session configuration failed"
                    }
                },
                backgroundHandler
            )
        } catch (e: CameraAccessException) {
            Logger.e("CameraEngine", "Failed to create capture session", e)
        }
    }

    private fun closeCamera() {
        try {
            if (!cameraOpenCloseLock.tryAcquire(2500, TimeUnit.MILLISECONDS)) {
                throw RuntimeException("Time out waiting to lock camera closing.")
            }

            captureSession?.apply {
                try {
                    stopRepeating()
                    abortCaptures()
                } catch (e: CameraAccessException) {
                    Logger.w("CameraEngine", "Error stopping session: ${e.message}")
                }
                close()
            }
            captureSession = null

            cameraDevice?.close()
            cameraDevice = null

            imageReader?.close()
            imageReader = null
        } catch (e: InterruptedException) {
            throw RuntimeException("Interrupted while trying to lock camera closing.", e)
        } finally {
            cameraOpenCloseLock.release()
            stopBackgroundThread()
        }
    }

    private fun findCameraId(cameraManager: CameraManager): String? {
        try {
            for (cameraId in cameraManager.cameraIdList) {
                val characteristics = cameraManager.getCameraCharacteristics(cameraId)
                val facing = characteristics.get(CameraCharacteristics.LENS_FACING)

                val desiredFacing = if (useFrontCamera) {
                    CameraCharacteristics.LENS_FACING_FRONT
                } else {
                    CameraCharacteristics.LENS_FACING_BACK
                }

                if (facing == desiredFacing) {
                    return cameraId
                }
            }
            return cameraManager.cameraIdList.firstOrNull()
        } catch (e: CameraAccessException) {
            Logger.e("CameraEngine", "Error finding camera", e)
            return null
        }
    }

    private fun chooseOptimalSize(sizes: Array<Size>, desiredWidth: Int, desiredHeight: Int): Size {
        if (sizes.isEmpty()) {
            return Size(desiredWidth, desiredHeight)
        }

        val bigEnough = sizes.filter { it.height >= desiredHeight && it.width >= desiredWidth }
        if (bigEnough.isNotEmpty()) {
            return bigEnough.minByOrNull { it.width * it.height } ?: sizes[0]
        }

        return sizes.maxByOrNull { it.width * it.height } ?: sizes[0]
    }
}
