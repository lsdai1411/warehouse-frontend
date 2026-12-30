<script setup>
import { defineAsyncComponent, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { errorMessage, fieldErrors } from '@/api/http'
import PasswordField from '@/components/PasswordField.vue'
import { useAuthStore } from '@/stores/auth'

// Bản build không kèm khu Dùng thử
const DemoAccounts = import.meta.env.DEV
  ? defineAsyncComponent(() => import('@/components/DemoAccounts.vue'))
  : null

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const serverErrors = ref({})

const required = (value) => !!value || 'Không được để trống'

function fillUsername(value) {
  username.value = value
  error.value = ''
  delete serverErrors.value.username
}

async function submit(event) {
  // Enter vẫn gửi được form khi nút đang xoay, nên phải tự chặn
  if (loading.value) return
  loading.value = true
  error.value = ''
  serverErrors.value = {}
  try {
    const { valid } = await event
    if (!valid) return
    await auth.login(username.value.trim(), password.value)
    await router.push(route.query.redirect || { name: 'home' })
  } catch (err) {
    error.value = errorMessage(err)
    serverErrors.value = fieldErrors(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-alert v-if="error" type="error" variant="tonal" class="mb-4">{{ error }}</v-alert>
  <v-alert v-else-if="route.query.registered" type="success" variant="tonal" class="mb-4">
    Đăng ký thành công. Tài khoản đang chờ quản trị viên kích hoạt.
  </v-alert>
  <v-alert v-else-if="auth.notice" type="warning" variant="tonal" class="mb-4">
    {{ auth.notice }}
  </v-alert>
  <v-form @submit.prevent="submit">
    <v-text-field
      v-model="username"
      label="Tên đăng nhập"
      placeholder="VD: hn.quanly"
      persistent-placeholder
      prepend-inner-icon="mdi-account-outline"
      autocomplete="username"
      :rules="[required]"
      :error-messages="serverErrors.username"
      @update:model-value="delete serverErrors.username"
    />
    <PasswordField
      v-model="password"
      label="Mật khẩu"
      autocomplete="current-password"
      :rules="[required]"
      :error-messages="serverErrors.password"
      @update:model-value="delete serverErrors.password"
    />
    <v-btn
      type="submit"
      color="primary"
      size="large"
      append-icon="mdi-arrow-right"
      block
      :loading="loading"
    >
      Đăng nhập
    </v-btn>
  </v-form>
  <p class="mt-4 text-center">
    Chưa có tài khoản?
    <router-link :to="{ name: 'register' }" class="text-primary">Đăng ký</router-link>
  </p>
  <component :is="DemoAccounts" v-if="DemoAccounts" @fill="fillUsername" />
</template>
