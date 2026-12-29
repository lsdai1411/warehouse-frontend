import { TOKEN_KEY, useAuthStore } from './auth'

// Đăng xuất hoặc đăng nhập ở tab khác thì tab này cập nhật theo
export function syncAuthAcrossTabs(pinia, router) {
  const auth = useAuthStore(pinia)

  window.addEventListener('storage', async (event) => {
    // key = null khi localStorage bị xóa sạch
    if (event.key !== null && event.key !== TOKEN_KEY) return
    const token = localStorage.getItem(TOKEN_KEY)
    if (token === auth.token) return

    auth.adoptToken(token)
    const { fullPath, meta } = router.currentRoute.value

    if (!token) {
      if (!meta.public) router.push({ name: 'login', query: { redirect: fullPath } })
      return
    }

    // Tài khoản ở tab khác có thể khác vai trò: nạp lại rồi kiểm tra trang đang mở
    try {
      await auth.fetchMe()
    } catch {
      return
    }
    const current = router.currentRoute.value
    if (current.meta.public || (current.meta.roles && !current.meta.roles.includes(auth.role))) {
      router.push({ name: 'home' })
    }
  })
}
