<script setup>
import { computed } from 'vue'
import { useTheme } from 'vuetify'
import { THEME_KEY } from '@/config/theme'

const theme = useTheme()
const isDark = computed(() => theme.global.current.value.dark)
const label = computed(() =>
  isDark.value ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối',
)

function toggle() {
  const name = isDark.value ? 'light' : 'dark'
  theme.change(name)
  localStorage.setItem(THEME_KEY, name)
}
</script>

<template>
  <v-btn
    :icon="isDark ? 'mdi-weather-night' : 'mdi-weather-sunny'"
    :aria-label="label"
    :title="label"
    variant="outlined"
    rounded="lg"
    @click="toggle"
  />
</template>
