<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuth } from './composables/useAuth.js'

const { initAuth } = useAuth()

onMounted(() => {
  initAuth()
})
</script>

