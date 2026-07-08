<template>
  <view class="calendar-container">
    <view class="calendar-header">
      <view class="header-left" @click="prevMonth">
        <text>{{ currentLang === 'ug' ? '❯' : '❮' }}</text>
      </view>
      <view class="header-center">
        <text>{{ $t(`calendar.${monthNames[currentMonth]}`) }} {{ currentYear }}</text>
      </view>
      <view class="header-right" @click="nextMonth">
        <text>{{ currentLang === 'ug' ? '❮' : '❯' }}</text>
      </view>
    </view>
    
    <view :class="['calendar-weekdays', { 'rtl': currentLang === 'ug' }]">
      <view v-for="(day, index) in weekdays" :key="index" class="weekday">
        <text>{{ $t(`calendar.${day}`) }}</text>
      </view>
    </view>
    
    <view class="calendar-days">
      <view
        v-for="(week, weekIndex) in calendarDays"
        :key="weekIndex"
        class="calendar-week"
      >
        <view
          v-for="(day, dayIndex) in week"
          :key="dayIndex"
          :class="['calendar-day', getDayClass(day)]"
          @click="handleDayClick(day)"
        >
          <text v-if="day" class="day-text">{{ getDayNumber(day) }}</text>
          <view v-if="day && isChecked(day)" class="check-dot"></view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getWeekDays, getToday, isToday, isFuture } from '@/utils/date'

const props = defineProps<{
  checkedDays: string[]
  modelValue?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'dayClick', value: string): void
}>()

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
const monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']

const now = new Date()
const currentYear = ref(now.getFullYear())
const currentMonth = ref(now.getMonth())

const calendarDays = computed(() => {
  return getWeekDays(currentYear.value, currentMonth.value)
})

function prevMonth() {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

function nextMonth() {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

function getDayClass(day: string): string {
  if (!day) return 'empty'
  
  const classes: string[] = []
  
  if (isToday(day)) {
    classes.push('today')
  }
  
  if (isFuture(day)) {
    classes.push('future')
  }
  
  if (isChecked(day)) {
    classes.push('checked')
  }
  
  if (props.modelValue === day) {
    classes.push('selected')
  }
  
  return classes.join(' ')
}

function isChecked(day: string): boolean {
  return props.checkedDays.includes(day)
}

function getDayNumber(day: string): string {
  return day.split('-')[2]
}

function handleDayClick(day: string) {
  if (!day || isFuture(day)) return
  emit('update:modelValue', day)
  emit('dayClick', day)
}

watch(() => props.modelValue, (val) => {
  if (val) {
    const [year, month] = val.split('-').map(Number)
    currentYear.value = year
    currentMonth.value = month - 1
  }
})
</script>

<style lang="scss" scoped>
.calendar-container {
  background-color: #ffffff;
  border-radius: $radius-lg;
  padding: 24rpx;
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 0;
}

.header-left,
.header-right {
  width: 60rpx;
  height: 60rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: $primary-color;
  
  &:active {
    opacity: 0.6;
  }
}

.header-center {
  flex: 1;
  text-align: center;
  font-size: $font-lg;
  font-weight: 600;
  color: $text-primary;
}

.calendar-weekdays {
  display: flex;
  padding: 10rpx 0;
  border-bottom: 2rpx solid $border-color;
  
  &.rtl {
    direction: rtl;
  }
}

.weekday {
  flex: 1;
  text-align: center;
  font-size: $font-sm;
  color: $text-muted;
}

.calendar-days {
  padding: 10rpx 0;
}

.calendar-week {
  display: flex;
}

.calendar-day {
  flex: 1;
  height: 80rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.2s;
  
  &.empty {
    pointer-events: none;
  }
  
  &.future {
    opacity: 0.4;
    pointer-events: none;
  }
  
  &.today {
    .day-text {
      background-color: $primary-color;
      color: #ffffff;
      border-radius: 50%;
      width: 56rpx;
      height: 56rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
  
  &.checked:not(.today) {
    .day-text {
      color: $success-color;
      font-weight: 600;
    }
  }
  
  &.selected {
    background-color: $primary-light;
    border-radius: $radius-md;
  }
  
  &:active {
    background-color: $bg-secondary;
    border-radius: $radius-md;
  }
}

.day-text {
  font-size: $font-base;
  color: $text-primary;
}

.check-dot {
  position: absolute;
  bottom: 8rpx;
  width: 12rpx;
  height: 12rpx;
  background-color: $success-color;
  border-radius: 50%;
}
</style>
