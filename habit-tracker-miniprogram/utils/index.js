function formatDate(date) {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getToday() {
  return formatDate(new Date())
}

function getYesterday() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return formatDate(d)
}

function getWeekDates() {
  const dates = []
  const now = new Date()
  const dayOfWeek = now.getDay() || 7
  const monday = new Date(now)
  monday.setDate(now.getDate() - dayOfWeek + 1)
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(monday)
    date.setDate(monday.getDate() + i)
    dates.push(formatDate(date))
  }
  return dates
}

function getMonthDates(year, month) {
  const dates = []
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  for (let i = 1; i <= daysInMonth; i++) {
    dates.push(`${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`)
  }
  return dates
}

function getWeekDays(lang) {
  if (lang === 'ug') {
    return ['دۈشەنبە', 'سەيشەنبە', 'چارشەنبە', 'پەيشەنبە', 'جۈمە', 'شەنبە', 'يەكشەنبە']
  }
  return ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
}

function getMonthName(month, lang) {
  const monthsZh = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  const monthsUg = ['يانۋار', 'فېۋرال', 'مارت', 'ئاپرېل', 'ماي', 'ئىيۇن', 'ئىيۇل', 'ئاۋغۇست', 'سېنتەبىر', 'ئۆكتەبىر', 'نويابىر', 'دېكابىر']
  return lang === 'ug' ? monthsUg[month] : monthsZh[month]
}

function calculateCompletionRate(records, totalDays) {
  if (totalDays === 0) return 0
  return Math.round((records.length / totalDays) * 100)
}

function getStreak(records) {
  if (records.length === 0) return 0
  
  const sortedDates = [...records].sort((a, b) => new Date(b) - new Date(a))
  let streak = 1
  const today = getToday()
  const yesterday = getYesterday()
  
  if (sortedDates[0] !== today && sortedDates[0] !== yesterday) {
    return 0
  }
  
  for (let i = 0; i < sortedDates.length - 1; i++) {
    const current = new Date(sortedDates[i])
    const next = new Date(sortedDates[i + 1])
    const diffDays = Math.round((current - next) / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) {
      streak++
    } else if (diffDays > 1) {
      break
    }
  }
  
  return streak
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

function isToday(dateStr) {
  return dateStr === getToday()
}

function getDaysDiff(date1, date2) {
  const d1 = new Date(date1)
  const d2 = new Date(date2)
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24))
}

function playSound(type) {
  if (wx.createInnerAudioContext) {
    const audioCtx = wx.createInnerAudioContext()
    audioCtx.src = type === 'success' ? '/sounds/success.mp3' : '/sounds/click.mp3'
    audioCtx.play()
    audioCtx.onEnded(() => {
      audioCtx.destroy()
    })
  }
}

function shareCard(data) {
  wx.showShareMenu({
    withShareTicket: true,
    menus: ['shareAppMessage', 'shareTimeline']
  })
}

function vibrate(type = 'short') {
  if (wx.vibrateShort) {
    wx.vibrateShort({ type: type === 'heavy' ? 'heavy' : 'medium' })
  }
}

module.exports = {
  formatDate,
  getToday,
  getYesterday,
  getWeekDates,
  getMonthDates,
  getWeekDays,
  getMonthName,
  calculateCompletionRate,
  getStreak,
  generateId,
  isToday,
  getDaysDiff,
  playSound,
  shareCard,
  vibrate
}