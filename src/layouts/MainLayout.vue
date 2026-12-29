<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { MENU } from '@/config/menu'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const drawer = ref(null)

const items = computed(() => MENU.filter((item) => !item.roles || item.roles.includes(auth.role)))

function logout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <v-app-bar color="primary">
    <v-app-bar-nav-icon aria-label="Mở menu" @click="drawer = !drawer" />
    <v-app-bar-title>Quản lý kho hàng</v-app-bar-title>
    <span class="mr-2 d-none d-sm-inline">{{ auth.user?.fullName }} ({{ auth.role }})</span>
    <v-btn prepend-icon="mdi-logout" @click="logout">Đăng xuất</v-btn>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer">
    <v-list nav>
      <v-list-item
        v-for="item in items"
        :key="item.title"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        exact
      />
    </v-list>
  </v-navigation-drawer>

  <v-main>
    <v-container fluid>
      <router-view />
    </v-container>
  </v-main>
</template>
