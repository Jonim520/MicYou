import { createSSRApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import zh from './locale/zh'
import ug from './locale/ug'

export function createApp() {
  const app = createSSRApp(App)
  const pinia = createPinia()
  
  const i18n = createI18n({
    legacy: false,
    locale: 'zh',
    fallbackLocale: 'zh',
    messages: {
      zh,
      ug
    }
  })
  
  app.use(pinia)
  app.use(i18n)
  
  return {
    app,
    pinia,
    i18n
  }
}
