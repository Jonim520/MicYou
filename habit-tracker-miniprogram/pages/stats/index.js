const app = getApp()
const i18n = require('../../i18n/index.js')
const utils = require('../../utils/index.js')

Page({
  data: {
    isRTL: false,
    habits: [],
    records: [],
    activeTimeTab: 'week',
    timeTabs: [],
    completionRate: 0,
    totalRecords: 0,
    avgDaily: 0,
    longestStreak: 0,
    chartData: [],
    rankingData: []
  },

  onLoad: function () {
    this.initData()
    this.initTabs()
    this.updateStats()
  },

  onShow: function () {
    this.initData()
    this.updateStats()
  },

  initData: function () {
    const lang = app.globalData.lang
    this.setData({
      habits: app.globalData.habits,
      records: app.globalData.records,
      isRTL: lang === 'ug'
    })
    i18n.setLang(lang)
  },

  initTabs: function () {
    const tabs = [
      { key: 'week', label: i18n.t('week_view') },
      { key: 'month', label: i18n.t('month_view') },
      { key: 'year', label: i18n.t('year_view') }
    ]
    this.setData({ timeTabs: tabs })
  },

  t: function (key) {
    return i18n.t(key)
  },

  switchTimeTab: function (e) {
    const key = e.currentTarget.dataset.key
    this.setData({ activeTimeTab: key })
    this.updateStats()
  },

  updateStats: function () {
    const { activeTimeTab, habits, records } = this.data
    
    let startDate = new Date()
    let endDate = new Date()
    let labels = []
    
    if (activeTimeTab === 'week') {
      startDate.setDate(startDate.getDate() - 6)
      labels = utils.getWeekDays(app.globalData.lang)
    } else if (activeTimeTab === 'month') {
      startDate.setDate(1)
      const daysInMonth = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate()
      labels = []
      for (let i = 1; i <= daysInMonth; i++) {
        labels.push(String(i))
      }
    } else {
      startDate.setMonth(0)
      startDate.setDate(1)
      labels = []
      for (let i = 0; i < 12; i++) {
        labels.push(utils.getMonthName(i, app.globalData.lang))
      }
    }

    const dateRange = this.getDateRange(startDate, endDate)
    const totalHabits = habits.length
    const totalDays = dateRange.length
    
    let completedRecords = records.filter(r => 
      dateRange.includes(r.date)
    )
    
    let completionRate = 0
    if (totalHabits > 0 && totalDays > 0) {
      completionRate = Math.round((completedRecords.length / (totalHabits * totalDays)) * 100)
    }

    const chartData = this.generateChartData(dateRange, labels, habits, records)
    
    const rankingData = this.generateRankingData(habits, records)

    const longestStreak = Math.max(...habits.map(h => h.bestStreak || 0), 0)
    
    const avgDaily = totalDays > 0 ? (completedRecords.length / totalDays).toFixed(1) : 0

    this.setData({
      completionRate: completionRate,
      totalRecords: completedRecords.length,
      avgDaily: avgDaily,
      longestStreak: longestStreak,
      chartData: chartData,
      rankingData: rankingData
    })
  },

  getDateRange: function (start, end) {
    const dates = []
    const current = new Date(start)
    const last = new Date(end)
    
    while (current <= last) {
      dates.push(utils.formatDate(current))
      current.setDate(current.getDate() + 1)
    }
    
    return dates
  },

  generateChartData: function (dateRange, labels, habits, records) {
    const totalHabits = habits.length
    const data = []
    
    dateRange.forEach((date, index) => {
      const dayRecords = records.filter(r => r.date === date)
      const percent = totalHabits > 0 ? Math.round((dayRecords.length / totalHabits) * 100) : 0
      
      data.push({
        label: labels[index],
        value: percent
      })
    })
    
    return data
  },

  generateRankingData: function (habits, records) {
    return habits
      .map(habit => {
        const habitRecords = records.filter(r => r.habitId === habit.id)
        const score = habitRecords.length * 10 + (habit.streak || 0) * 5
        return {
          ...habit,
          score: score
        }
      })
      .sort((a, b) => b.score - a.score)
      .map((habit, index) => ({
        ...habit,
        rank: index + 1
      }))
  },

  exportReport: function () {
    const { habits, records, activeTimeTab } = this.data
    const lang = app.globalData.lang
    
    let report = `${lang === 'ug' ? 'ئادەت تۈگۈش ھەپتەمە' : '习惯打卡报表'}\n\n`
    report += `${lang === 'ug' ? 'سۈئەت' : '时间'}: ${new Date().toLocaleString()}\n`
    report += `${lang === 'ug' ? 'نەتىجى' : '类型'}: ${activeTimeTab === 'week' ? (lang === 'ug' ? 'ھەپتە' : '周') : activeTimeTab === 'month' ? (lang === 'ug' ? 'ئاي' : '月') : (lang === 'ug' ? 'يىل' : '年')}\n\n`
    
    report += `${lang === 'ug' ? 'ئادەت سىنىقى' : '习惯统计'}:\n`
    habits.forEach(habit => {
      const habitRecords = records.filter(r => r.habitId === habit.id)
      report += `  ${habit.icon} ${habit.name}: ${habitRecords.length} ${lang === 'ug' ? 'تاماملاندى' : '次完成'}, ${habit.streak} ${lang === 'ug' ? 'تۇتۇپ كېتىلغان' : '天连续'}\n`
    })
    
    report += `\n${lang === 'ug' ? 'جەمئىي' : '总计'}: ${records.length} ${lang === 'ug' ? 'تاماملاندى' : '次完成'}\n`

    wx.showModal({
      title: i18n.t('monthly_report'),
      content: report,
      showCancel: false,
      confirmText: i18n.t('confirm')
    })
  }
})