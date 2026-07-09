const app = getApp()
const i18n = require('../../i18n/index.js')
const utils = require('../../utils/index.js')

Page({
  data: {
    habits: [],
    records: [],
    isRTL: false,
    currentLang: 'zh',
    currentLangText: '汉语',
    greeting: '',
    currentDate: '',
    todayCompleted: 0,
    totalHabits: 0,
    totalStreak: 0,
    weekData: []
  },

  onLoad: function () {
    this.initData()
    this.updateGreeting()
    this.updateWeekData()
  },

  onShow: function () {
    this.initData()
    this.updateWeekData()
  },

  initData: function () {
    const lang = app.globalData.lang
    this.setData({
      habits: app.globalData.habits,
      records: app.globalData.records,
      isRTL: lang === 'ug',
      currentLang: lang,
      currentLangText: lang === 'ug' ? '维吾尔语' : '汉语',
      totalHabits: app.globalData.habits.length,
      todayCompleted: this.getTodayCompleted(),
      totalStreak: this.getTotalStreak()
    })
    i18n.setLang(lang)
  },

  t: function (key) {
    return i18n.t(key)
  },

  updateGreeting: function () {
    const hour = new Date().getHours()
    let greeting = ''
    if (hour < 6) {
      greeting = i18n.t('welcome')
    } else if (hour < 12) {
      greeting = '早上好'
    } else if (hour < 14) {
      greeting = '中午好'
    } else if (hour < 18) {
      greeting = '下午好'
    } else {
      greeting = '晚上好'
    }
    this.setData({
      greeting: greeting,
      currentDate: this.getFormattedDate()
    })
  },

  getFormattedDate: function () {
    const now = new Date()
    const lang = app.globalData.lang
    const year = now.getFullYear()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const weekDay = now.getDay() || 7
    
    const weekDaysZh = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    const weekDaysUg = ['يەكشەنبە', 'دۈشەنبە', 'سەيشەنبە', 'چارشەنبە', 'پەيشەنبە', 'جۈمە', 'شەنبە']
    
    const weekDayStr = lang === 'ug' ? weekDaysUg[weekDay - 1] : weekDaysZh[weekDay - 1]
    
    return `${year}${lang === 'ug' ? ' يىلى ' : '年'}${month}${lang === 'ug' ? ' ئاي ' : '月'}${day}${lang === 'ug' ? ' كۈن ' : '日'} ${weekDayStr}`
  },

  getTodayCompleted: function () {
    const today = utils.getToday()
    return this.data.records.filter(r => r.date === today).length
  },

  getTotalStreak: function () {
    return Math.max(...this.data.habits.map(h => h.streak), 0)
  },

  isChecked: function (habitId) {
    const today = utils.getToday()
    return this.data.records.some(r => r.habitId === habitId && r.date === today)
  },

  toggleCheck: function (e) {
    const habitId = e.currentTarget.dataset.id
    const today = utils.getToday()
    const isChecked = this.isChecked(habitId)
    
    if (isChecked) {
      wx.showModal({
        title: i18n.t('confirm'),
        content: i18n.t('undo_check'),
        success: (res) => {
          if (res.confirm) {
            app.toggleRecord(habitId, today)
            this.initData()
            utils.vibrate()
          }
        }
      })
    } else {
      app.toggleRecord(habitId, today)
      this.initData()
      utils.vibrate('heavy')
      wx.showToast({
        title: i18n.t('congratulations'),
        icon: 'success'
      })
    }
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

  updateWeekData: function () {
    const weekDates = utils.getWeekDates()
    const weekDays = utils.getWeekDays(app.globalData.lang)
    const habits = this.data.habits
    const records = this.data.records
    
    const weekData = weekDates.map((date, index) => {
      const dayRecords = records.filter(r => r.date === date)
      const completed = dayRecords.length
      const total = habits.length
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0
      
      return {
        date: date,
        day: weekDays[index],
        completed: completed,
        total: total,
        percent: percent
      }
    })
    
    this.setData({ weekData })
  },

  toggleLang: function () {
    const newLang = this.data.currentLang === 'zh' ? 'ug' : 'zh'
    app.setLang(newLang)
    this.initData()
    this.updateGreeting()
    this.updateWeekData()
    
    wx.showToast({
      title: newLang === 'ug' ? '维吾尔语' : '汉语',
      icon: 'success'
    })
  },

  goToHabits: function () {
    wx.switchTab({ url: '/pages/habit/index' })
  },

  goToAddHabit: function () {
    wx.navigateTo({ url: '/pages/habit/edit' })
  },

  goToTimer: function () {
    wx.switchTab({ url: '/pages/timer/index' })
  },

  goToDiary: function () {
    wx.switchTab({ url: '/pages/diary/index' })
  },

  goToStats: function () {
    wx.switchTab({ url: '/pages/stats/index' })
  }
})