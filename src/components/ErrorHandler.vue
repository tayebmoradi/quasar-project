<template>
  <div class="error-handler">
    <q-card class="error-card">
      <q-card-section class="text-center">
        <q-icon name="error" size="4rem" color="negative" />
        <div class="text-h6 q-mt-md text-negative">{{ title }}</div>
        <div class="text-body2 q-mt-sm text-grey-6">{{ message }}</div>
        <q-btn
          v-if="retryAction"
          color="primary"
          label="تلاش مجدد"
          class="q-mt-md"
          @click="retryAction"
        />
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'خطا',
  },
  message: {
    type: String,
    default: 'متأسفانه خطایی رخ داده است',
  },
  retryAction: {
    type: Function,
    default: null,
  },
})
</script>

<style lang="scss" scoped>
.error-handler {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  min-height: 200px;
}

.error-card {
  max-width: 400px;
  width: 100%;
}
</style>
