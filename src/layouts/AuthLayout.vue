<script setup>
import AppLogo from '@/components/AppLogo.vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
</script>

<template>
  <v-main class="bg-auth-background">
    <div class="d-flex justify-end pa-4">
      <ThemeToggle />
    </div>
    <v-container class="d-flex justify-center pt-0 pt-sm-6 pb-8">
      <v-card width="100%" max-width="460" class="pa-5 pa-sm-10" elevation="3">
        <div class="text-center mb-6">
          <AppLogo />
          <h1 class="text-h5 font-weight-bold mt-2">Quản lý kho hàng</h1>
        </div>
        <router-view />
      </v-card>
    </v-container>
  </v-main>
</template>
