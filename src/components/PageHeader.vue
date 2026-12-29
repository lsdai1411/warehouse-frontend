<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<template>
  <h1 class="text-h5 mb-4">{{ title }}</h1>
</template>
