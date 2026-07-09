const app = getApp()
const i18n = require('../../i18n/index.js')

Page({
  data: {
    isRTL: false,
    currentLang: 'zh',
    currentLangText: '汉语',
    showLangModal: false,
    fontSizes: [
      { key: 'small', label: '小' },
      { key: 'medium', label: '中' },
      { key: 'large', label: '大' }
    ],
    currentFontSize: 'medium',
    darkMode: false,
    reminderEnabled: false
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
    
    const fontSize = wx.getStorageSync('fontSize') || 'medium'
    const darkMode = wx.getStorageSync('darkMode') || false
    const reminderEnabled = wx.getStorageSync('reminderEnabled') || false
    
    this.setData({
      isRTL: lang === 'ug',
      currentLang: lang,
      currentLangText: lang === 'ug' ? '维吾尔语' : '汉语',
      currentFontSize: fontSize,
      darkMode: darkMode,
      reminderEnabled: reminderEnabled
    })
  },

  t: function (key) {
    return i18n.t(key)
  },

  showLanguageModal: function () {
    this.setData({ showLangModal: true })
  },

  hideLanguageModal: function () {
    this.setData({ showLangModal: false })
  },

  selectLang: function (e) {
    const lang = e.currentTarget.dataset.lang
    if (lang === this.data.currentLang) {
      this.hideLanguageModal()
      return
    }
    
    app.setLang(lang)
    
    this.setData({
      currentLang: lang,
      currentLangText: lang === 'ug' ? '维吾尔语' : '汉语',
      isRTL: lang === 'ug',
      showLangModal: false
    })
    
    wx.showToast({
      title: lang === 'ug' ? '维吾尔语' : '汉语',
      icon: 'success'
    })
    
    setTimeout(() => {
      wx.reLaunch({ url: '/pages/home/index' })
    }, 1500)
  },

  setFontSize: function (e) {
    const size = e.currentTarget.dataset.size
    this.setData({ currentFontSize: size })
    wx.setStorageSync('fontSize', size)
    
    wx.showToast({
      title: i18n.t('data_saved'),
      icon: 'success'
    })
  },

  toggleDarkMode: function (e) {
    const darkMode = e.detail.value
    this.setData({ darkMode: darkMode })
    wx.setStorageSync('darkMode', darkMode)
    
    wx.showToast({
      title: darkMode ? i18n.t('dark_mode') + i18n.t('enabled') : i18n.t('dark_mode') + i18n.t('disabled'),
      icon: 'none'
    })
  },

  toggleReminder: function (e) {
    const enabled = e.detail.value
    this.setData({ reminderEnabled: enabled })
    wx.setStorageSync('reminderEnabled', enabled)
    
    if (enabled) {
      wx.requestSubscribeMessage({
        tmplIds: ['habit_reminder'],
        success: () => {
          wx.showToast({
            title: i18n.t('notification') + i18n.t('enabled'),
            icon: 'success'
          })
        },
        fail: () => {
          wx.showToast({
            title: i18n.t('permission') + i18n.t('denied'),
            icon: 'none'
          })
        }
      })
    } else {
      wx.showToast({
        title: i18n.t('notification') + i18n.t('disabled'),
        icon: 'none'
      })
    }
  },

  syncData: function () {
    wx.showLoading({ title: i18n.t('sync_data') })
    
    setTimeout(() => {
      wx.hideLoading()
      wx.showToast({
        title: i18n.t('sync_success'),
        icon: 'success'
      })
    }, 1500)
  },

  exportData: function () {
    const data = {
      habits: app.globalData.habits,
      records: app.globalData.records,
      diaries: app.globalData.diaries,
      exportTime: new Date().toISOString()
    }
    
    const jsonStr = JSON.stringify(data, null, 2)
    wx.setClipboardData({
      data: jsonStr,
      success: () => {
        wx.showToast({
          title: i18n.t('data_saved') + i18n.t('copied'),
          icon: 'success'
        })
      }
    })
  },

  clearData: function () {
    wx.showModal({
      title: i18n.t('confirm'),
      content: i18n.t('delete_confirm'),
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync()
          app.globalData.habits = []
          app.globalData.records = []
          app.globalData.diaries = []
          app.globalData.userInfo = null
          
          wx.showToast({
            title: i18n.t('data_saved'),
            icon: 'success'
          })
          
          setTimeout(() => {
            wx.reLaunch({ url: '/pages/home/index' })
          }, 1500)
        }
      }
    })
  },

  showShare: function () {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })
    
    wx.showToast({
      title: i18n.t('share') + i18n.t('enabled'),
      icon: 'none'
    })
  },

  showAbout: function () {
    const lang = app.globalData.lang
    wx.showModal({
      title: i18n.t('about'),
      content: `${lang === 'ug' ? 'ئادەت تۈگۈش' : '习惯打卡'} v1.0.0\n\n${lang === 'ug' ? 'بۇ ئادەت تۈگۈش پروگراممىسى بىلەن سىز ئادەتلىرىڭىزنى تۈگۈپ، مەلۇماتىڭىزنى ساقلىيالايسىز.' : '这是一款习惯打卡小程序，帮助你养成好习惯，记录打卡数据。'}`,
      showCancel: false
    })
  }
})