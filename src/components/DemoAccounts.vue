<script setup>
import { ref } from 'vue'

// Chỉ dùng khi chạy dev: điền sẵn tên đăng nhập, không bao giờ chứa mật khẩu
const emit = defineEmits(['fill'])

const warehouses = [
  { title: 'Hà Nội', value: 'hn' },
  { title: 'Đà Nẵng', value: 'dn' },
  { title: 'TP.HCM', value: 'hcm' },
]
const warehouse = ref('hn')
</script>

<template>
  <v-divider class="my-6" />
  <div class="d-flex align-center justify-space-between mb-3">
    <span class="text-medium-emphasis">Dùng thử</span>
    <v-btn variant="outlined" @click="emit('fill', 'admin')">Quản trị</v-btn>
  </div>
  <v-row dense>
    <v-col cols="12" sm="4">
      <v-select
        v-model="warehouse"
        :items="warehouses"
        aria-label="Chọn kho"
        density="compact"
        hide-details
      />
    </v-col>
    <v-col cols="6" sm="4">
      <v-btn variant="outlined" height="40" block @click="emit('fill', `${warehouse}.quanly`)">
        Quản lý
      </v-btn>
    </v-col>
    <v-col cols="6" sm="4">
      <v-btn variant="outlined" height="40" block @click="emit('fill', `${warehouse}.nhanvien`)">
        Nhân viên
      </v-btn>
    </v-col>
  </v-row>
</template>
