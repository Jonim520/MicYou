<template>
  <view class="task-card" :class="{ 'rtl': currentLang === 'ug' }">
    <view class="task-header">
      <view class="task-status" :class="task.status">
        <text>{{ $t(`task.${task.status}`) }}</text>
      </view>
      <view class="task-actions">
        <text class="action-btn edit" @click="handleEdit">{{ $t('common.edit') }}</text>
        <text class="action-btn" @click="handleArchive">{{ task.status === 'active' ? $t('task.archiveTask') : $t('task.createTask') }}</text>
        <text class="action-btn delete" @click="handleDelete">{{ $t('common.delete') }}</text>
      </view>
    </view>
    
    <view class="task-body">
      <text class="task-name">{{ task.name }}</text>
      <text v-if="task.description" class="task-desc">{{ task.description }}</text>
      <view class="task-meta">
        <view class="meta-item">
          <text class="meta-icon">📅</text>
          <text>{{ $t(`task.${task.frequency}`) }}</text>
        </view>
        <view v-if="task.reminder" class="meta-item">
          <text class="meta-icon">⏰</text>
          <text>{{ task.reminder }}</text>
        </view>
      </view>
    </view>
    
    <view v-if="task.status === 'active'" class="task-footer">
      <view class="checkin-btn" @click="handleCheckin">
        <text>{{ todayChecked ? $t('checkin.alreadyChecked') : $t('home.checkin') }}</text>
      </view>
      <view class="streak-info">
        <text>{{ $t('home.streak') }} {{ streakDays }} {{ $t('home.days') }}</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Task } from '@/stores/task'
import { getStreakDays, getToday } from '@/utils/date'

const props = defineProps<{
  task: Task
  checkins: string[]
}>()

const emit = defineEmits<{
  (e: 'edit', task: Task): void
  (e: 'delete', taskId: string): void
  (e: 'archive', taskId: string): void
  (e: 'checkin', taskId: string): void
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const todayChecked = computed(() => props.checkins.includes(getToday()))
const streakDays = computed(() => getStreakDays(props.checkins))

function handleEdit() {
  emit('edit', props.task)
}

function handleDelete() {
  emit('delete', props.task._id)
}

function handleArchive() {
  emit('archive', props.task._id)
}

function handleCheckin() {
  emit('checkin', props.task._id)
}
</script>

<style lang="scss" scoped>
.task-card {
  background-color: #ffffff;
  border-radius: $radius-lg;
  padding: 24rpx;
  margin-bottom: 20rpx;
  box-shadow: $shadow-sm;
  transition: all 0.2s;
  
  &.rtl {
    direction: rtl;
  }
  
  &:active {
    transform: scale(0.99);
  }
}

.task-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16rpx;
}

.task-status {
  padding: 6rpx 16rpx;
  border-radius: $radius-sm;
  font-size: $font-xs;
  
  &.active {
    background-color: $success-color;
    color: #ffffff;
  }
  
  &.archived {
    background-color: $bg-tertiary;
    color: $text-muted;
  }
}

.task-actions {
  display: flex;
  gap: 20rpx;
}

.action-btn {
  font-size: $font-sm;
  color: $text-secondary;
  
  &.edit {
    color: $primary-color;
  }
  
  &.delete {
    color: $error-color;
  }
  
  &:active {
    opacity: 0.6;
  }
}

.task-body {
  margin-bottom: 20rpx;
}

.task-name {
  display: block;
  font-size: $font-lg;
  font-weight: 600;
  color: $text-primary;
  margin-bottom: 8rpx;
}

.task-desc {
  display: block;
  font-size: $font-sm;
  color: $text-secondary;
  margin-bottom: 16rpx;
  line-height: 1.6;
}

.task-meta {
  display: flex;
  gap: 30rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: $font-sm;
  color: $text-muted;
}

.meta-icon {
  font-size: 24rpx;
}

.task-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16rpx;
  border-top: 2rpx solid $border-color;
}

.checkin-btn {
  padding: 12rpx 32rpx;
  background-color: $primary-color;
  border-radius: $radius-md;
  font-size: $font-sm;
  color: #ffffff;
  
  &:active {
    background-color: $primary-dark;
  }
}

.streak-info {
  font-size: $font-sm;
  color: $text-secondary;
}
</style>
