const zh = require('./zh.json')
const ug = require('./ug.json')

let currentLang = 'zh'

const translations = {
  zh,
  ug
}

function setLang(lang) {
  if (translations[lang]) {
    currentLang = lang
  }
}

function t(key) {
  const lang = currentLang
  if (translations[lang] && translations[lang][key]) {
    return translations[lang][key]
  }
  return translations['zh'][key] || key
}

function getCurrentLang() {
  return currentLang
}

function isRTL() {
  return currentLang === 'ug'
}

module.exports = {
  setLang,
  t,
  getCurrentLang,
  isRTL,
  translations
}