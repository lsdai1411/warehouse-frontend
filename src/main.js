import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createVuetify } from 'vuetify'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

import App from './App.vue'
import { savedTheme, themes } from './config/theme'
import router from './router'
import { setupInterceptors } from './api/http'
import { useAuthStore } from './stores/auth'
import { syncAuthAcrossTabs } from './stores/authSync'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)

const auth = useAuthStore(pinia)
setupInterceptors({
  getToken: () => auth.token,
  onUnauthorized: () => {
    auth.logout()
    const current = router.currentRoute.value
    if (current.name && !current.meta.public) {
      router.push({ name: 'login', query: { redirect: current.fullPath } })
    }
  },
})

app.use(router)
syncAuthAcrossTabs(pinia, router)
app.use(
  createVuetify({
    icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
    theme: { defaultTheme: savedTheme(), themes },
    defaults: { VTextField: { variant: 'outlined' }, VSelect: { variant: 'outlined' } },
  }),
)
app.mount('#app')
