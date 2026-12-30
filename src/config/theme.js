export const THEME_KEY = 'warehouse.theme'

// auth-background là nền của màn Đăng nhập, Đăng ký
export const themes = {
  light: { colors: { 'auth-background': '#F2F4F7' } },
  dark: { colors: { 'auth-background': '#0F1115' } },
}

export const savedTheme = () => (localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light')
