const i18n = require('./i18n/index.js')

App({
  globalData: {
    lang: 'zh',
    habits: [],
    records: [],
    diaries: [],
    userInfo: null
  },

  onLaunch: function () {
    const savedLang = wx.getStorageSync('userLang')
    if (savedLang) {
      this.globalData.lang = savedLang
    }
    
    this.loadData()
    
    wx.getSystemInfo({
      success: (res) => {
        this.globalData.systemInfo = res
      }
    })
  },

  onShow: function () {},

  onHide: function () {},

  loadData: function () {
    const habits = wx.getStorageSync('habits')
    const records = wx.getStorageSync('records')
    const diaries = wx.getStorageSync('diaries')
    const userInfo = wx.getStorageSync('userInfo')
    
    if (habits) this.globalData.habits = JSON.parse(habits)
    if (records) this.globalData.records = JSON.parse(records)
    if (diaries) this.globalData.diaries = JSON.parse(diaries)
    if (userInfo) this.globalData.userInfo = JSON.parse(userInfo)
  },

  saveData: function () {
    wx.setStorageSync('habits', JSON.stringify(this.globalData.habits))
    wx.setStorageSync('records', JSON.stringify(this.globalData.records))
    wx.setStorageSync('diaries', JSON.stringify(this.globalData.diaries))
    if (this.globalData.userInfo) {
      wx.setStorageSync('userInfo', JSON.stringify(this.globalData.userInfo))
    }
  },

  setLang: function (lang) {
    this.globalData.lang = lang
    wx.setStorageSync('userLang', lang)
    i18n.setLang(lang)
  },

  t: function (key) {
    return i18n.t(key)
  },

  addHabit: function (habit) {
    const newHabit = {
      id: Date.now(),
      ...habit,
      createdAt: new Date().toISOString(),
      status: 'active',
      streak: 0,
      totalCompleted: 0
    }
    this.globalData.habits.push(newHabit)
    this.saveData()
    return newHabit
  },

  updateHabit: function (id, updates) {
    const index = this.globalData.habits.findIndex(h => h.id === id)
    if (index !== -1) {
      this.globalData.habits[index] = { ...this.globalData.habits[index], ...updates }
      this.saveData()
    }
  },

  deleteHabit: function (id) {
    this.globalData.habits = this.globalData.habits.filter(h => h.id !== id)
    this.globalData.records = this.globalData.records.filter(r => r.habitId !== id)
    this.globalData.diaries = this.globalData.diaries.filter(d => d.habitId !== id)
    this.saveData()
  },

  toggleRecord: function (habitId, date) {
    const existingIndex = this.globalData.records.findIndex(
      r => r.habitId === habitId && r.date === date
    )
    
    if (existingIndex !== -1) {
      this.globalData.records.splice(existingIndex, 1)
      this.updateHabitStats(habitId)
      return false
    } else {
      this.globalData.records.push({
        id: Date.now(),
        habitId,
        date,
        completedAt: new Date().toISOString()
      })
      this.updateHabitStats(habitId)
      return true
    }
  },

  updateHabitStats: function (habitId) {
    const habit = this.globalData.habits.find(h => h.id === habitId)
    if (!habit) return

    const habitRecords = this.globalData.records.filter(r => r.habitId === habitId)
    habit.totalCompleted = habitRecords.length
    
    const dates = habitRecords.map(r => r.date).sort()
    let maxStreak = 0
    let currentStreak = 0
    let prevDate = null
    
    for (const date of dates) {
      if (!prevDate) {
        currentStreak = 1
      } else {
        const prev = new Date(prevDate)
        const curr = new Date(date)
        const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24))
        if (diffDays === 1) {
          currentStreak++
        } else if (diffDays === 0) {
        } else {
          currentStreak = 1
        }
      }
      maxStreak = Math.max(maxStreak, currentStreak)
      prevDate = date
    }
    
    habit.streak = maxStreak
    habit.bestStreak = Math.max(habit.bestStreak || 0, maxStreak)
    
    this.saveData()
  },

  addDiary: function (diary) {
    const newDiary = {
      id: Date.now(),
      ...diary,
      createdAt: new Date().toISOString()
    }
    this.globalData.diaries.push(newDiary)
    this.saveData()
    return newDiary
  }
})