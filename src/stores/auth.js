import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { authApi } from '@/api/auth'

export const TOKEN_KEY = 'warehouse.token'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY))
  const user = ref(null)
  // Lý do bị đưa về màn Đăng nhập, ví dụ không kết nối được máy chủ
  const notice = ref('')
  const role = computed(() => user.value?.role ?? null)

  async function login(username, password) {
    const { data } = await authApi.login(username, password)
    notice.value = ''
    token.value = data.token
    user.value = data.user
    localStorage.setItem(TOKEN_KEY, data.token)
  }

  async function fetchMe() {
    const { data } = await authApi.me()
    user.value = data
    notice.value = ''
  }

  // Nhận token do tab khác ghi vào localStorage
  function adoptToken(newToken) {
    token.value = newToken
    user.value = null
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem(TOKEN_KEY)
  }

  return { token, user, notice, role, login, fetchMe, adoptToken, logout }
})
