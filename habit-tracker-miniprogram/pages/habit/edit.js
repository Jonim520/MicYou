const app = getApp()
const i18n = require('../../i18n/index.js')

Page({
  data: {
    isRTL: false,
    isEdit: false,
    habitId: null,
    form: {
      name: '',
      icon: '📝',
      color: '#10b981',
      category: 'fitness',
      frequency: 'daily',
      target: 1,
      reminder: ''
    },
    icons: ['📝', '🏃', '📚', '💪', '💤', '🎯', '💡', '🎨', '🎵', '🍎', '💧', '🌙', '🔥', '⭐', '💯'],
    colors: ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4', '#84cc16'],
    categories: [],
    frequencies: [],
    targets: [1, 2, 3, 4, 5, 10]
  },

  onLoad: function (options) {
    const lang = app.globalData.lang
    i18n.setLang(lang)
    
    this.setData({
      isRTL: lang === 'ug',
      categories: [
        { key: 'fitness', label: i18n.t('category_fitness') },
        { key: 'study', label: i18n.t('category_study') },
        { key: 'reading', label: i18n.t('category_reading') },
        { key: 'work', label: i18n.t('category_work') },
        { key: 'sleep', label: i18n.t('category_sleep') }
      ],
      frequencies: [
        { key: 'daily', label: i18n.t('frequency_daily') },
        { key: 'weekly', label: i18n.t('frequency_weekly') },
        { key: 'monthly', label: i18n.t('frequency_monthly') }
      ]
    })

    if (options && options.id) {
      this.data.isEdit = true
      this.data.habitId = parseInt(options.id)
      this.loadHabit()
    }
  },

  t: function (key) {
    return i18n.t(key)
  },

  loadHabit: function () {
    const habit = app.globalData.habits.find(h => h.id === this.data.habitId)
    if (habit) {
      this.setData({
        form: {
          name: habit.name || '',
          icon: habit.icon || '📝',
          color: habit.color || '#10b981',
          category: habit.category || 'fitness',
          frequency: habit.frequency || 'daily',
          target: habit.target || 1,
          reminder: habit.reminder || ''
        }
      })
    }
  },

  onNameInput: function (e) {
    this.setData({
      'form.name': e.detail.value
    })
  },

  selectIcon: function (e) {
    const icon = e.currentTarget.dataset.icon
    this.setData({
      'form.icon': icon
    })
  },

  selectColor: function (e) {
    const color = e.currentTarget.dataset.color
    this.setData({
      'form.color': color
    })
  },

  selectCategory: function (e) {
    const category = e.currentTarget.dataset.category
    this.setData({
      'form.category': category
    })
  },

  selectFrequency: function (e) {
    const frequency = e.currentTarget.dataset.frequency
    this.setData({
      'form.frequency': frequency
    })
  },

  selectTarget: function (e) {
    const target = parseInt(e.currentTarget.dataset.target)
    this.setData({
      'form.target': target
    })
  },

  onReminderChange: function (e) {
    this.setData({
      'form.reminder': e.detail.value
    })
  },

  saveHabit: function () {
    const { form, isEdit, habitId } = this.data
    
    if (!form.name.trim()) {
      wx.showToast({
        title: i18n.t('please_input'),
        icon: 'none'
      })
      return
    }

    if (isEdit) {
      app.updateHabit(habitId, form)
    } else {
      app.addHabit(form)
    }

    wx.showToast({
      title: i18n.t('data_saved'),
      icon: 'success'
    })

    setTimeout(() => {
      wx.navigateBack()
    }, 1000)
  },

  deleteHabit: function () {
    wx.showModal({
      title: i18n.t('confirm'),
      content: i18n.t('delete_confirm'),
      success: (res) => {
        if (res.confirm) {
          app.deleteHabit(this.data.habitId)
          wx.showToast({
            title: i18n.t('data_saved'),
            icon: 'success'
          })
          setTimeout(() => {
            wx.navigateBack()
          }, 1000)
        }
      }
    })
  },

  goBack: function () {
    wx.navigateBack()
  }
})