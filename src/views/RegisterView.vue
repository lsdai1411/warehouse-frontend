<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authApi } from '@/api/auth'
import { errorMessage, fieldErrors } from '@/api/http'
import PageHeader from '@/components/PageHeader.vue'
import { fullNameRules, passwordRules, usernameRules } from '@/config/registerRules'

const router = useRouter()

const fullName = ref('')
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)
const error = ref('')
const serverErrors = ref({})

const confirmRules = [
  (value) => !!value || 'Không được để trống',
  (value) => value === password.value || 'Mật khẩu nhập lại không khớp.',
]

async function submit(event) {
  // Enter vẫn gửi được form khi nút đang xoay, nên phải tự chặn
  if (loading.value) return
  loading.value = true
  error.value = ''
  serverErrors.value = {}
  try {
    const { valid } = await event
    if (!valid) return
    await authApi.register({
      username: username.value.trim(),
      password: password.value,
      fullName: fullName.value.trim(),
    })
    await router.push({ name: 'login', query: { registered: '1' } })
  } catch (err) {
    // 409: trùng tên, hiện ngay dưới ô tên đăng nhập
    if (err.response?.status === 409) {
      serverErrors.value = { username: [errorMessage(err)] }
    } else {
      error.value = errorMessage(err)
      serverErrors.value = fieldErrors(err)
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <PageHeader title="Đăng ký" />
  <v-alert v-if="error" type="error" variant="tonal" class="mb-4">{{ error }}</v-alert>
  <v-form @submit.prevent="submit">
    <v-text-field
      v-model="fullName"
      label="Họ tên"
      autocomplete="name"
      :rules="fullNameRules"
      :error-messages="serverErrors.fullName"
      @update:model-value="delete serverErrors.fullName"
    />
    <v-text-field
      v-model="username"
      label="Tên đăng nhập"
      autocomplete="username"
      :rules="usernameRules"
      :error-messages="serverErrors.username"
      @update:model-value="delete serverErrors.username"
    />
    <v-text-field
      v-model="password"
      label="Mật khẩu"
      type="password"
      autocomplete="new-password"
      :rules="passwordRules"
      :error-messages="serverErrors.password"
      @update:model-value="delete serverErrors.password"
    />
    <v-text-field
      v-model="confirmPassword"
      label="Nhập lại mật khẩu"
      type="password"
      autocomplete="new-password"
      :rules="confirmRules"
    />
    <v-btn type="submit" color="primary" block :loading="loading">Đăng ký</v-btn>
  </v-form>
  <p class="mt-4 text-center">
    Đã có tài khoản? <router-link :to="{ name: 'login' }">Đăng nhập</router-link>
  </p>
</template>
