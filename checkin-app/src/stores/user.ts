import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref<any>(null)
  const isLoggedIn = computed(() => !!userInfo.value)
  
  async function checkLogin() {
    const savedUser = uni.getStorageSync('userInfo')
    if (savedUser) {
      userInfo.value = JSON.parse(savedUser)
    }
  }
  
  async function login(userData: any) {
    userInfo.value = userData
    uni.setStorageSync('userInfo', JSON.stringify(userData))
  }
  
  async function logout() {
    userInfo.value = null
    uni.removeStorageSync('userInfo')
  }
  
  async function updateUserInfo(info: any) {
    userInfo.value = { ...userInfo.value, ...info }
    uni.setStorageSync('userInfo', JSON.stringify(userInfo.value))
  }
  
  return {
    userInfo,
    isLoggedIn,
    checkLogin,
    login,
    logout,
    updateUserInfo
  }
})
