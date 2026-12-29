import { ROLES } from './roles'

// Mục không khai báo roles thì mọi tài khoản đều thấy
export const MENU = [
  { title: 'Trang chủ', icon: 'mdi-home', to: { name: 'home' } },
  { title: 'Hàng hóa', icon: 'mdi-package-variant-closed', to: { name: 'products' } },
  { title: 'Lập phiếu', icon: 'mdi-file-document-plus', to: { name: 'voucher-create' } },
  { title: 'Thống kê', icon: 'mdi-chart-bar', to: { name: 'statistics' } },
  { title: 'Tài khoản', icon: 'mdi-account-group', to: { name: 'accounts' }, roles: [ROLES.ADMIN] },
]
