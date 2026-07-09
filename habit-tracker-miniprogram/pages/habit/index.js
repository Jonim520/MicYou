const app = getApp()
const i18n = require('../../i18n/index.js')
const utils = require('../../utils/index.js')

Page({
  data: {
    habits: [],
    records: [],
    isRTL: false,
    activeTab: 'active',
    tabs: [],
    filteredHabits: [],
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth(),
    currentMonthText: '',
    weekDays: [],
    calendarDays: [],
    selectedDate: ''
  },

  onLoad: function () {
    this.initData()
    this.initTabs()
    this.updateCalendar()
  },

  onShow: function () {
    this.initData()
    this.updateCalendar()
  },

  initData: function () {
    const lang = app.globalData.lang
    this.setData({
      habits: app.globalData.habits,
      records: app.globalData.records,
      isRTL: lang === 'ug',
      selectedDate: utils.getToday()
    })
    i18n.setLang(lang)
    this.filterHabits()
  },

  initTabs: function () {
    const lang = app.globalData.lang
    const tabs = [
      { key: 'active', label: i18n.t('active_habits') },
      { key: 'all', label: i18n.t('all_habits') },
      { key: 'archived', label: i18n.t('archived_habits') }
    ]
    this.setData({ tabs })
  },

  t: function (key) {
    return i18n.t(key)
  },

  filterHabits: function () {
    const { habits, activeTab } = this.data
    let filtered = habits
    
    if (activeTab === 'active') {
      filtered = habits.filter(h => h.status === 'active')
    } else if (activeTab === 'archived') {
      filtered = habits.filter(h => h.status === 'archived')
    }
    
    this.setData({ filteredHabits: filtered })
  },

  switchTab: function (e) {
    const key = e.currentTarget.dataset.key
    this.setData({ activeTab: key })
    this.filterHabits()
  },

  getCategoryName: function (category) {
    const categoryMap = {
      fitness: i18n.t('category_fitness'),
      study: i18n.t('category_study'),
      reading: i18n.t('category_reading'),
      work: i18n.t('category_work'),
      sleep: i18n.t('category_sleep')
    }
    return categoryMap[category] || category
  },

  getStatusText: function (status) {
    const statusMap = {
      active: i18n.t('active_habits'),
      paused: i18n.t('pause_habit'),
      archived: i18n.t('archived_habits')
    }
    return statusMap[status] || status
  },

  getFrequencyText: function (frequency) {
    const freqMap = {
      daily: i18n.t('frequency_daily'),
      weekly: i18n.t('frequency_weekly'),
      monthly: i18n.t('frequency_monthly')
    }
    return freqMap[frequency] || frequency
  },

  goToAdd: function () {
    wx.navigateTo({ url: '/pages/habit/edit' })
  },

  editHabit: function (e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/habit/edit?id=${id}` })
  },

  deleteHabit: function (e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: i18n.t('confirm'),
      content: i18n.t('delete_confirm'),
      success: (res) => {
        if (res.confirm) {
          app.deleteHabit(id)
          this.initData()
          wx.showToast({
            title: i18n.t('data_saved'),
            icon: 'success'
          })
        }
      }
    })
  },

  showHabitDetail: function (e) {
    const id = e.currentTarget.dataset.id
    const habit = this.data.habits.find(h => h.id === id)
    if (!habit) return

    const habitRecords = this.data.records.filter(r => r.habitId === id)
    const completionRate = habit.createdAt 
      ? Math.round((habitRecords.length / this.getDaysSinceCreated(habit.createdAt)) * 100)
      : 0

    wx.showModal({
      title: habit.name,
      content: `${i18n.t('streak')}: ${habit.streak}\n${i18n.t('total_completed')}: ${habit.totalCompleted}\n${i18n.t('best_streak')}: ${habit.bestStreak || 0}\n${i18n.t('completion_rate')}: ${completionRate}%`,
      showCancel: false
    })
  },

  getDaysSinceCreated: function (createdAt) {
    const created = new Date(createdAt)
    const today = new Date()
    return Math.max(1, Math.round((today - created) / (1000 * 60 * 60 * 24)))
  },

  updateCalendar: function () {
    const { currentYear, currentMonth } = this.data
    const lang = app.globalData.lang
    
    this.setData({
      currentMonthText: `${currentYear} ${utils.getMonthName(currentMonth, lang)}`,
      weekDays: utils.getWeekDays(lang)
    })
    
    this.generateCalendarDays()
  },

  generateCalendarDays: function () {
    const { currentYear, currentMonth, records, habits } = this.data
    const today = utils.getToday()
    
    const firstDay = new Date(currentYear, currentMonth, 1)
    const lastDay = new Date(currentYear, currentMonth + 1, 0)
    
    const startDayOfWeek = firstDay.getDay() || 7
    const daysInMonth = lastDay.getDate()
    
    const calendarDays = []
    
    for (let i = 1; i < startDayOfWeek; i++) {
      calendarDays.push({ day: '', date: '', records: [], isToday: false, isSelected: false })
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      const dayRecords = records.filter(r => r.date === dateStr)
      
      calendarDays.push({
        day: day,
        date: dateStr,
        records: dayRecords,
        isToday: dateStr === today,
        isSelected: dateStr === this.data.selectedDate
      })
    }
    
    this.setData({ calendarDays })
  },

  prevMonth: function () {
    let { currentYear, currentMonth } = this.data
    currentMonth--
    if (currentMonth < 0) {
      currentMonth = 11
      currentYear--
    }
    this.setData({ currentYear, currentMonth })
    this.updateCalendar()
  },

  nextMonth: function () {
    let { currentYear, currentMonth } = this.data
    currentMonth++
    if (currentMonth > 11) {
      currentMonth = 0
      currentYear++
    }
    this.setData({ currentYear, currentMonth })
    this.updateCalendar()
  },

  selectDate: function (e) {
    const date = e.currentTarget.dataset.date
    if (!date) return
    this.setData({ selectedDate: date })
    this.generateCalendarDays()
    
    const dayRecords = this.data.records.filter(r => r.date === date)
    if (dayRecords.length > 0) {
      const habitNames = dayRecords.map(r => {
        const habit = this.data.habits.find(h => h.id === r.habitId)
        return habit ? habit.name : ''
      }).filter(n => n).join(', ')
      
      wx.showToast({
        title: `${date}: ${habitNames}`,
        icon: 'none',
        duration: 2000
      })
    }
  },

  getHabitColor: function (habitId) {
    const habit = this.data.habits.find(h => h.id === habitId)
    return habit ? habit.color : '#10b981'
  }
})