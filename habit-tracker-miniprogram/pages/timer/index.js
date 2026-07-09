const app = getApp()
const i18n = require('../../i18n/index.js')
const utils = require('../../utils/index.js')

Page({
  data: {
    isRTL: false,
    currentMode: 'focus',
    focusDuration: 25,
    breakDuration: 5,
    timeLeft: 1500,
    isRunning: false,
    todayFocusCount: 0,
    totalFocusTime: 0,
    progressPercent: 100,
    timerInterval: null
  },

  onLoad: function () {
    const lang = app.globalData.lang
    i18n.setLang(lang)
    this.setData({
      isRTL: lang === 'ug',
      timeLeft: this.data.focusDuration * 60
    })
    this.loadStats()
  },

  onShow: function () {
    this.loadStats()
  },

  onUnload: function () {
    this.stopTimer()
  },

  t: function (key) {
    return i18n.t(key)
  },

  loadStats: function () {
    const today = utils.getToday()
    const focusRecords = wx.getStorageSync('focusRecords') || []
    const todayRecords = focusRecords.filter(r => r.date === today)
    
    this.setData({
      todayFocusCount: todayRecords.length,
      totalFocusTime: Math.round(focusRecords.reduce((sum, r) => sum + r.duration, 0) / 60)
    })
  },

  formatTime: function (seconds) {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  },

  startTimer: function () {
    if (this.data.isRunning) return
    
    this.setData({ isRunning: true })
    
    this.data.timerInterval = setInterval(() => {
      let timeLeft = this.data.timeLeft - 1
      
      if (timeLeft <= 0) {
        this.completeTimer()
        return
      }
      
      const totalSeconds = this.data.currentMode === 'focus' 
        ? this.data.focusDuration * 60 
        : this.data.breakDuration * 60
      const progressPercent = Math.round((timeLeft / totalSeconds) * 100)
      
      this.setData({
        timeLeft: timeLeft,
        progressPercent: progressPercent
      })
    }, 1000)
  },

  pauseTimer: function () {
    if (!this.data.isRunning) return
    
    if (this.data.timerInterval) {
      clearInterval(this.data.timerInterval)
      this.data.timerInterval = null
    }
    
    this.setData({ isRunning: false })
  },

  stopTimer: function () {
    this.pauseTimer()
    
    const totalSeconds = this.data.currentMode === 'focus' 
      ? this.data.focusDuration * 60 
      : this.data.breakDuration * 60
    
    this.setData({
      timeLeft: totalSeconds,
      progressPercent: 100
    })
  },

  completeTimer: function () {
    this.stopTimer()
    
    if (this.data.currentMode === 'focus') {
      this.saveFocusRecord()
      wx.showToast({
        title: i18n.t('focus_complete'),
        icon: 'success',
        duration: 2000
      })
      
      if (wx.vibrateShort) {
        wx.vibrateShort({ type: 'heavy' })
      }
    }
    
    this.switchMode(null, this.data.currentMode === 'focus' ? 'break' : 'focus')
  },

  saveFocusRecord: function () {
    const focusRecords = wx.getStorageSync('focusRecords') || []
    focusRecords.push({
      id: Date.now(),
      date: utils.getToday(),
      duration: this.data.focusDuration * 60,
      createdAt: new Date().toISOString()
    })
    wx.setStorageSync('focusRecords', focusRecords)
    this.loadStats()
  },

  switchMode: function (e, mode) {
    const newMode = mode || e.currentTarget.dataset.mode
    
    if (newMode === this.data.currentMode) return
    
    this.stopTimer()
    
    const duration = newMode === 'focus' ? this.data.focusDuration : this.data.breakDuration
    
    this.setData({
      currentMode: newMode,
      timeLeft: duration * 60,
      progressPercent: 100
    })
  },

  adjustTime: function (e) {
    const type = e.currentTarget.dataset.type
    const dir = parseInt(e.currentTarget.dataset.dir)
    
    if (type === 'focus') {
      let newDuration = this.data.focusDuration + dir
      newDuration = Math.max(5, Math.min(120, newDuration))
      
      if (!this.data.isRunning && this.data.currentMode === 'focus') {
        this.setData({
          focusDuration: newDuration,
          timeLeft: newDuration * 60,
          progressPercent: 100
        })
      } else {
        this.setData({ focusDuration: newDuration })
      }
    } else {
      let newDuration = this.data.breakDuration + dir
      newDuration = Math.max(1, Math.min(30, newDuration))
      
      if (!this.data.isRunning && this.data.currentMode === 'break') {
        this.setData({
          breakDuration: newDuration,
          timeLeft: newDuration * 60,
          progressPercent: 100
        })
      } else {
        this.setData({ breakDuration: newDuration })
      }
    }
  }
})