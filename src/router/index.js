import { createRouter, createWebHistory } from 'vue-router'
import { errorMessage } from '@/api/http'
import { ROLES } from '@/config/roles'
import { useAuthStore } from '@/stores/auth'
import AuthLayout from '@/layouts/AuthLayout.vue'
import MainLayout from '@/layouts/MainLayout.vue'

// Chỉ MainLayout được dùng path '/', nếu không '/' sẽ khớp vào layout không có trang con
const authPage = (name, view) => ({
  path: `/${name}`,
  component: AuthLayout,
  meta: { public: true },
  children: [{ path: '', name, component: view }],
})

const routes = [
  authPage('login', () => import('@/views/LoginView.vue')),
  authPage('register', () => import('@/views/RegisterView.vue')),
  {
    path: '/',
    component: MainLayout,
    children: [
      { path: '', name: 'home', component: () => import('@/views/HomeView.vue') },
      { path: 'products', name: 'products', component: () => import('@/views/ProductsView.vue') },
      {
        path: 'vouchers/new',
        name: 'voucher-create',
        component: () => import('@/views/VoucherCreateView.vue'),
      },
      {
        path: 'vouchers/:id(\\d+)',
        name: 'voucher-detail',
        component: () => import('@/views/VoucherDetailView.vue'),
      },
      {
        path: 'statistics',
        name: 'statistics',
        component: () => import('@/views/StatisticsView.vue'),
      },
      {
        path: 'accounts',
        name: 'accounts',
        component: () => import('@/views/AccountsView.vue'),
        meta: { roles: [ROLES.ADMIN] },
      },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Tải lại trang: còn token nhưng chưa có thông tin người dùng
  if (auth.token && !auth.user) {
    try {
      await auth.fetchMe()
    } catch (error) {
      // 401 đã được interceptor xóa token; lỗi khác thì giữ token và báo lý do
      if (error.response?.status !== 401) auth.notice = errorMessage(error)
    }
  }

  if (to.meta.public) {
    return auth.user ? { name: 'home' } : true
  }
  if (!auth.user) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.roles && !to.meta.roles.includes(auth.role)) {
    return { name: 'home' }
  }
  return true
})

export default router
