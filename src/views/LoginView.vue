<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { errorMessage, fieldErrors } from '@/api/http'
import PageHeader from '@/components/PageHeader.vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const username = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const serverErrors = ref({})

const required = (value) => !!value || 'Không được để trống'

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
  <PageHeader title="Đăng nhập" />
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
      autocomplete="username"
      :rules="[required]"
      :error-messages="serverErrors.username"
      @update:model-value="delete serverErrors.username"
    />
    <v-text-field
      v-model="password"
      label="Mật khẩu"
      type="password"
      autocomplete="current-password"
      :rules="[required]"
      :error-messages="serverErrors.password"
      @update:model-value="delete serverErrors.password"
    />
    <v-btn type="submit" color="primary" block :loading="loading">Đăng nhập</v-btn>
  </v-form>
  <p class="mt-4 text-center">
    Chưa có tài khoản? <router-link :to="{ name: 'register' }">Đăng ký</router-link>
  </p>
</template>
