<template>
  <view class="medal-wall" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="medal-header">
      <text class="title">{{ $t('medal.title') }}</text>
      <text class="count">{{ userMedals.length }} {{ $t('mine.totalMedals') }}</text>
    </view>
    
    <view class="medal-grid">
      <view
        v-for="medal in medals"
        :key="medal.id"
        :class="['medal-item', { 'unlocked': isUnlocked(medal.id), 'locked': !isUnlocked(medal.id) }]"
        @click="showMedalDetail(medal)"
      >
        <view class="medal-icon">
          <text>{{ medal.icon }}</text>
        </view>
        <text class="medal-name">{{ $t(`medal.${medal.name}`) }}</text>
        <text class="medal-tier">{{ $t(`medal.${medal.tier}`) }}</text>
      </view>
    </view>
    
    <view v-if="showDetail" class="medal-modal" @click="showDetail = false">
      <view class="modal-content" @click.stop>
        <view class="modal-icon">
          <text>{{ selectedMedal?.icon }}</text>
        </view>
        <text class="modal-name">{{ $t(`medal.${selectedMedal?.name}`) }}</text>
        <text class="modal-desc">{{ $t(`medal.${selectedMedal?.name}Desc`) }}</text>
        <view class="modal-status">
          <text :class="{ 'unlocked': isUnlocked(selectedMedal?.id), 'locked': !isUnlocked(selectedMedal?.id) }">
            {{ isUnlocked(selectedMedal?.id) ? $t('common.success') : $t('common.noData') }}
          </text>
        </view>
        <view class="modal-close" @click="showDetail = false">
          <text>{{ $t('common.close') }}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  userMedals: string[]
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const showDetail = ref(false)
const selectedMedal = ref<Medal | null>(null)

interface Medal {
  id: string
  name: string
  tier: string
  icon: string
  condition: number
}

const medals: Medal[] = [
  { id: 'first_checkin', name: 'firstCheckin', tier: 'bronze', icon: '🏅', condition: 1 },
  { id: 'three_days', name: 'threeDays', tier: 'bronze', icon: '📅', condition: 3 },
  { id: 'seven_days', name: 'sevenDays', tier: 'silver', icon: '🥈', condition: 7 },
  { id: 'thirty_days', name: 'thirtyDays', tier: 'silver', icon: '🔥', condition: 30 },
  { id: 'hundred_days', name: 'hundredDays', tier: 'gold', icon: '💯', condition: 100 },
  { id: 'three_hundred_days', name: 'threeHundredDays', tier: 'gold', icon: '🌟', condition: 365 },
  { id: 'five_tasks', name: 'fiveTasks', tier: 'bronze', icon: '✅', condition: 5 },
  { id: 'ten_tasks', name: 'tenTasks', tier: 'silver', icon: '🎯', condition: 10 },
  { id: 'completed_task', name: 'completedTask', tier: 'bronze', icon: '🎊', condition: 1 },
  { id: 'ten_completed', name: 'tenCompleted', tier: 'silver', icon: '🎁', condition: 10 },
  { id: 'fifty_completed', name: 'fiftyCompleted', tier: 'gold', icon: '🏆', condition: 50 },
  { id: 'hundred_completed', name: 'hundredCompleted', tier: 'diamond', icon: '💎', condition: 100 }
]

function isUnlocked(medalId?: string): boolean {
  if (!medalId) return false
  return props.userMedals.includes(medalId)
}

function showMedalDetail(medal: Medal) {
  selectedMedal.value = medal
  showDetail.value = true
}
</script>

<style lang="scss" scoped>
.medal-wall {
  padding: 24rpx;
  
  &.rtl {
    direction: rtl;
  }
}

.medal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24rpx;
}

.title {
  font-size: $font-xl;
  font-weight: 600;
  color: $text-primary;
}

.count {
  font-size: $font-base;
  color: $text-secondary;
}

.medal-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 24rpx;
}

.medal-item {
  width: calc((100% - 3 * 24rpx) / 4);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 12rpx;
  background-color: #ffffff;
  border-radius: $radius-md;
  transition: all 0.2s;
  
  &.unlocked {
    box-shadow: $shadow-sm;
    
    &:active {
      transform: scale(0.95);
    }
  }
  
  &.locked {
    opacity: 0.4;
    filter: grayscale(1);
  }
}

.medal-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.medal-name {
  font-size: $font-xs;
  color: $text-primary;
  text-align: center;
  margin-bottom: 4rpx;
}

.medal-tier {
  font-size: 20rpx;
  color: $text-muted;
}

.medal-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  width: 80%;
  background-color: #ffffff;
  border-radius: $radius-xl;
  padding: 48rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.modal-icon {
  font-size: 96rpx;
  margin-bottom: 24rpx;
}

.modal-name {
  font-size: $font-xl;
  font-weight: 600;
  color: $text-primary;
  margin-bottom: 16rpx;
}

.modal-desc {
  font-size: $font-base;
  color: $text-secondary;
  text-align: center;
  margin-bottom: 32rpx;
  line-height: 1.6;
}

.modal-status {
  margin-bottom: 32rpx;
  
  text {
    padding: 12rpx 32rpx;
    border-radius: $radius-md;
    
    &.unlocked {
      background-color: $success-color;
      color: #ffffff;
    }
    
    &.locked {
      background-color: $bg-tertiary;
      color: $text-muted;
    }
  }
}

.modal-close {
  padding: 16rpx 48rpx;
  background-color: $primary-color;
  border-radius: $radius-md;
  color: #ffffff;
  
  &:active {
    background-color: $primary-dark;
  }
}
</style>
