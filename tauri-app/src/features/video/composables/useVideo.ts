import { ref, onMounted, onUnmounted } from 'vue';
import { listen, type UnlistenFn } from '@tauri-apps/api/event';

export interface VideoFrameEvent {
  frame_data: number[];
  width: number;
  height: number;
  frame_format: number;
  timestamp: number;
}

export function useVideo() {
  const videoFrameUrl = ref<string | null>(null);
  const videoWidth = ref(0);
  const videoHeight = ref(0);
  const isVideoActive = ref(false);
  const showVideoPanel = ref(false);

  let unlistenVideoFrame: UnlistenFn | null = null;
  let lastFrameTime = 0;
  const minFrameInterval = 50;

  function toggleVideoPanel() {
    showVideoPanel.value = !showVideoPanel.value;
  }

  function arrayBufferToBase64(buffer: number[]): string {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  onMounted(async () => {
    unlistenVideoFrame = await listen<VideoFrameEvent>('video-frame', (event) => {
      const frame = event.payload;
      const now = Date.now();
      
      if (now - lastFrameTime < minFrameInterval) {
        return;
      }
      lastFrameTime = now;

      try {
        if (frame.frame_format === 0) {
          const base64 = arrayBufferToBase64(frame.frame_data);
          videoFrameUrl.value = `data:image/jpeg;base64,${base64}`;
          videoWidth.value = frame.width;
          videoHeight.value = frame.height;
          isVideoActive.value = true;
        }
      } catch (e) {
        console.error('Failed to process video frame:', e);
      }
    });
  });

  onUnmounted(() => {
    if (unlistenVideoFrame) unlistenVideoFrame();
    if (videoFrameUrl.value) {
      videoFrameUrl.value = null;
    }
  });

  return {
    videoFrameUrl,
    videoWidth,
    videoHeight,
    isVideoActive,
    showVideoPanel,
    toggleVideoPanel,
  };
}
