import axios from 'axios'
import { API_BASE_URL } from '@/config/env'

export const http = axios.create({ baseURL: API_BASE_URL, timeout: 15000 })

export function setupInterceptors({ getToken, onUnauthorized }) {
  http.interceptors.request.use((config) => {
    const token = getToken()
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })

  http.interceptors.response.use(
    (response) => response,
    (error) => {
      // 401 khi đăng nhập là sai mật khẩu, để màn Đăng nhập tự hiển thị
      if (error.response?.status === 401 && error.config.url !== '/auth/login') {
        onUnauthorized()
      }
      return Promise.reject(error)
    },
  )
}

// Lấy thông báo từ ProblemDetails của back-end
export function errorMessage(error) {
  if (!error.response) return 'Không kết nối được máy chủ.'
  return error.response.data?.detail || 'Đã có lỗi xảy ra, vui lòng thử lại.'
}

// Lỗi 400 theo từng trường: { username: ['...'], password: ['...'] }
export function fieldErrors(error) {
  return error.response?.data?.errors ?? {}
}
