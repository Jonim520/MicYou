<script setup lang="ts">
import { computed } from 'vue';
import { Video as VideoIcon, X } from 'lucide-vue-next';

const props = defineProps<{
  videoFrameUrl: string | null;
  videoWidth: number;
  videoHeight: number;
  isVideoActive: boolean;
}>();

const emit = defineEmits<{
  close: [];
}>();

const aspectRatio = computed(() => {
  if (props.videoWidth > 0 && props.videoHeight > 0) {
    return props.videoWidth / props.videoHeight;
  }
  return 4 / 3;
});
</script>

<template>
  <div class="haze-surface rounded-2xl overflow-hidden flex flex-col h-full">
    <div class="flex items-center justify-between px-3 py-2 border-b border-white/5">
      <div class="flex items-center gap-2">
        <VideoIcon class="w-4 h-4 text-primary" />
        <span class="text-xs font-bold text-foreground">Camera</span>
        <div
          v-if="isVideoActive"
          class="w-1.5 h-1.5 rounded-full bg-success animate-pulse"
        />
      </div>
      <button
        @click="emit('close')"
        class="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
      >
        <X class="w-3.5 h-3.5 text-on-surface-variant" />
      </button>
    </div>
    
    <div class="flex-1 flex items-center justify-center bg-black/30 p-2 min-h-0">
      <div
        v-if="videoFrameUrl && isVideoActive"
        class="relative w-full h-full flex items-center justify-center"
      >
        <img
          :src="videoFrameUrl"
          alt="Camera"
          class="max-w-full max-h-full object-contain rounded-lg"
          :style="{ aspectRatio: aspectRatio }"
        />
      </div>
      <div
        v-else
        class="flex flex-col items-center justify-center text-on-surface-variant"
      >
        <VideoIcon class="w-12 h-12 mb-2 opacity-30" />
        <span class="text-xs">Waiting for camera...</span>
      </div>
    </div>
  </div>
</template>
