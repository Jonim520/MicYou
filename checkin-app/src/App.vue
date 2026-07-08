<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/stores/user'

const { locale } = useI18n()
const userStore = useUserStore()

onLaunch(() => {
  const savedLang = uni.getStorageSync('language')
  if (savedLang) {
    locale.value = savedLang
  }
  userStore.checkLogin()
})

onShow(() => {
})

onHide(() => {
})
</script>

<style lang="scss">
@import './styles/global.scss';
@import './styles/fonts.scss';
</style>
