<template>
  <div class="loading-spinner">
    <q-spinner-dots size="50px" color="primary" />
    <div class="text-h6 q-mt-md">{{ message }}</div>
  </div>
</template>

<script setup>
defineProps({
  message: {
    type: String,
    default: 'در حال بارگذاری...'
  }
})
</script>

<style lang="scss" scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  min-height: 200px;
}
</style> 