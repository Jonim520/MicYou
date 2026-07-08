<template>
  <view :class="['custom-tabbar', { 'rtl': currentLang === 'ug' }]">
    <view
      v-for="(item, index) in tabs"
      :key="index"
      :class="['tab-item', { 'active': currentIndex === index }]"
      @click="switchTab(index)"
    >
      <view class="tab-icon">
        <text class="icon-text">{{ item.icon }}</text>
      </view>
      <text class="tab-text">{{ $t(item.label) }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  current: number
}>()

const emit = defineEmits<{
  (e: 'change', index: number): void
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const currentIndex = ref(props.current)

const tabs = [
  { path: '/pages/home/index', label: 'tabbar.home', icon: '🏠' },
  { path: '/pages/task/index', label: 'tabbar.task', icon: '📋' },
  { path: '/pages/stats/index', label: 'tabbar.stats', icon: '📊' },
  { path: '/pages/mine/index', label: 'tabbar.mine', icon: '👤' }
]

function switchTab(index: number) {
  if (currentIndex.value === index) return
  currentIndex.value = index
  emit('change', index)
  uni.switchTab({
    url: tabs[index].path
  })
}

watch(() => props.current, (val) => {
  currentIndex.value = val
})

onMounted(() => {
  currentIndex.value = props.current
})
</script>

<style lang="scss" scoped>
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 110rpx;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-around;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 999;
  
  &.rtl {
    direction: rtl;
  }
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10rpx 0;
  transition: all 0.2s;
  
  &.active {
    .tab-icon {
      transform: scale(1.1);
    }
    
    .tab-text {
      color: $primary-color;
      font-weight: 500;
    }
  }
}

.tab-icon {
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 6rpx;
  transition: transform 0.2s;
}

.icon-text {
  font-size: 40rpx;
}

.tab-text {
  font-size: 22rpx;
  color: #999999;
  transition: color 0.2s;
}
</style>
