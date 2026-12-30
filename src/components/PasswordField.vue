<script setup>
import { ref } from 'vue'

// Thuộc tính truyền vào (v-model, label, rules...) chuyển thẳng cho v-text-field
defineOptions({ inheritAttrs: false })

const visible = ref(false)
</script>

<template>
  <v-text-field
    v-bind="$attrs"
    :type="visible ? 'text' : 'password'"
    prepend-inner-icon="mdi-lock-outline"
  >
    <template #append-inner>
      <v-btn
        :icon="visible ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
        :aria-label="visible ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'"
        variant="text"
        density="comfortable"
        @click="visible = !visible"
      />
    </template>
  </v-text-field>
</template>
