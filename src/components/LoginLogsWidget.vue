<template>
  <q-card class="login-logs-widget">
    <q-card-section>
      <div class="row items-center justify-between q-mb-md">
        <div class="text-h6">لاگ‌های ورود و خروج</div>
        <q-btn
          color="primary"
          icon="list_alt"
          label="مشاهده همه"
          size="sm"
          @click="$router.push('/logs')"
        />
      </div>

      <!-- Quick Stats -->
      <div class="row q-gutter-sm q-mb-md">
        <div class="col-6">
          <div class="text-center">
            <div class="text-h6 text-positive">{{ todayLogins }}</div>
            <div class="text-caption text-grey-6">ورودهای امروز</div>
          </div>
        </div>
        <div class="col-6">
          <div class="text-center">
            <div class="text-h6 text-negative">{{ todayLogouts }}</div>
            <div class="text-caption text-grey-6">خروج‌های امروز</div>
          </div>
        </div>
      </div>

      <!-- Recent Logs List -->
      <div class="recent-logs">
        <div v-for="log in recentLogs" :key="log.id" class="log-item q-mb-sm">
          <div class="row items-center justify-between">
            <div class="row items-center">
              <q-avatar size="32px" class="q-mr-sm">
                <img :src="log.userAvatar" />
              </q-avatar>
              <div>
                <div class="text-weight-medium">{{ log.userName }}</div>
                <div class="text-caption text-grey-6">{{ log.timestamp }}</div>
              </div>
            </div>
            <div class="row items-center">
              <q-chip
                :color="log.action === 'ورود' ? 'positive' : 'negative'"
                text-color="white"
                size="sm"
                :icon="log.action === 'ورود' ? 'login' : 'logout'"
              >
                {{ log.action }}
              </q-chip>
              <q-chip
                :color="log.status === 'موفق' ? 'positive' : 'warning'"
                text-color="white"
                size="sm"
                class="q-ml-xs"
              >
                {{ log.status }}
              </q-chip>
            </div>
          </div>
        </div>
      </div>

      <!-- Show More Button -->
      <div class="text-center q-mt-md">
        <q-btn
          flat
          color="primary"
          label="نمایش لاگ‌های بیشتر"
          icon="expand_more"
          @click="$router.push('/logs')"
        />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { ref, computed } from 'vue'

// Sample logs data
const logs = ref([
  {
    id: 1,
    userName: 'علی احمدی',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'ورود',
    status: 'موفق',
    timestamp: '14:30',
  },
  {
    id: 2,
    userName: 'فاطمه محمدی',
    userAvatar: 'https://cdn.quasar.dev/img/avatar.png',
    action: 'ورود',
    status: 'موفق',
    timestamp: '14:25',
  },
  {
    id: 3,
    userName: 'محمد رضایی',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'خروج',
    status: 'موفق',
    timestamp: '14:20',
  },
  {
    id: 4,
    userName: 'زهرا کریمی',
    userAvatar: 'https://cdn.quasar.dev/img/avatar.png',
    action: 'ورود',
    status: 'ناموفق',
    timestamp: '14:15',
  },
  {
    id: 5,
    userName: 'حسین نوری',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'ورود',
    status: 'موفق',
    timestamp: '14:10',
  },
])

// Get recent logs (last 5)
const recentLogs = computed(() => {
  return logs.value.slice(0, 5)
})

// Calculate today's statistics
const todayLogins = computed(() => {
  return logs.value.filter((log) => log.action === 'ورود').length
})

const todayLogouts = computed(() => {
  return logs.value.filter((log) => log.action === 'خروج').length
})
</script>

<style lang="scss" scoped>
.login-logs-widget {
  height: 400px;
}

.recent-logs {
  max-height: 250px;
  overflow-y: auto;
}

.log-item {
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
}

.recent-logs::-webkit-scrollbar {
  width: 4px;
}

.recent-logs::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.recent-logs::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 2px;
}

.recent-logs::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
