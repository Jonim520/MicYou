const app = getApp()
const i18n = require('../../i18n/index.js')

Page({
  data: {
    isRTL: false,
    diaries: [],
    habits: [],
    showAddModal: false,
    newDiaryContent: '',
    selectedHabit: null,
    habitNames: []
  },

  onLoad: function () {
    this.initData()
  },

  onShow: function () {
    this.initData()
  },

  initData: function () {
    const lang = app.globalData.lang
    i18n.setLang(lang)
    
    this.setData({
      diaries: app.globalData.diaries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
      habits: app.globalData.habits,
      isRTL: lang === 'ug',
      habitNames: app.globalData.habits.map(h => ({ id: h.id, name: h.name }))
    })
  },

  t: function (key) {
    return i18n.t(key)
  },

  formatDate: function (dateStr) {
    const date = new Date(dateStr)
    const lang = app.globalData.lang
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    const hour = date.getHours()
    const minute = date.getMinutes()
    
    return `${year}${lang === 'ug' ? ' يىلى ' : '年'}${month}${lang === 'ug' ? ' ئاي ' : '月'}${day}${lang === 'ug' ? ' كۈن ' : '日'} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
  },

  getHabitName: function (habitId) {
    const habit = this.data.habits.find(h => h.id === habitId)
    return habit ? habit.name : ''
  },

  showAddDiary: function () {
    this.setData({
      showAddModal: true,
      newDiaryContent: '',
      selectedHabit: null
    })
  },

  hideAddDiary: function () {
    this.setData({ showAddModal: false })
  },

  onDiaryInput: function (e) {
    this.setData({ newDiaryContent: e.detail.value })
  },

  onHabitSelect: function (e) {
    const index = e.detail.value
    this.setData({ selectedHabit: this.data.habitNames[index] })
  },

  saveDiary: function () {
    const content = this.data.newDiaryContent.trim()
    if (!content) {
      wx.showToast({
        title: i18n.t('please_input'),
        icon: 'none'
      })
      return
    }

    app.addDiary({
      content: content,
      habitId: this.data.selectedHabit ? this.data.selectedHabit.id : null
    })

    this.hideAddDiary()
    this.initData()
    wx.showToast({
      title: i18n.t('data_saved'),
      icon: 'success'
    })
  },

  deleteDiary: function (e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: i18n.t('confirm'),
      content: i18n.t('delete_confirm'),
      success: (res) => {
        if (res.confirm) {
          app.globalData.diaries = app.globalData.diaries.filter(d => d.id !== id)
          app.saveData()
          this.initData()
          wx.showToast({
            title: i18n.t('data_saved'),
            icon: 'success'
          })
        }
      }
    })
  },

  readAloud: function (e) {
    const text = e.currentTarget.dataset.text
    const lang = app.globalData.lang
    
    if (wx.createInnerAudioContext) {
      wx.showToast({
        title: i18n.t('read_aloud'),
        icon: 'none',
        duration: 1500
      })
      
      if ('speechSynthesis' in wx) {
        wx.speechSynthesis.speak({
          text: text,
          lang: lang === 'ug' ? 'ug-CN' : 'zh-CN',
          success: () => {},
          fail: () => {
            wx.showToast({
              title: i18n.t('read_aloud') + i18n.t('failed'),
              icon: 'none'
            })
          }
        })
      }
    }
  }
})