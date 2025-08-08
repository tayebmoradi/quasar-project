<template>
  <q-page class="logs-page q-pa-md">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h4 class="text-h4 q-mb-xs">لاگ‌های سیستم</h4>
        <p class="text-grey-6 q-ma-none">مشاهده تمام فعالیت‌های ورود و خروج کاربران</p>
      </div>
      <div class="row items-center q-gutter-sm">
        <q-btn color="primary" icon="download" label="دانلود گزارش" />
        <q-btn color="secondary" icon="refresh" label="بروزرسانی" />
      </div>
    </div>

    <!-- Log Statistics -->
    <div class="row q-gutter-md q-mb-lg">
      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-blue text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">ورودهای امروز</div>
                <div class="text-h4 q-mt-sm">{{ todayLogins }}</div>
              </div>
              <q-icon name="login" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-green text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">خروج‌های امروز</div>
                <div class="text-h4 q-mt-sm">{{ todayLogouts }}</div>
              </div>
              <q-icon name="logout" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-orange text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کاربران فعال</div>
                <div class="text-h4 q-mt-sm">{{ activeUsers }}</div>
              </div>
              <q-icon name="person" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-purple text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کل لاگ‌ها</div>
                <div class="text-h4 q-mt-sm">{{ totalLogs }}</div>
              </div>
              <q-icon name="list_alt" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Filters -->
    <q-card class="q-mb-md">
      <q-card-section>
        <div class="row q-gutter-md items-center">
          <div class="col-12 col-md-3">
            <q-select
              v-model="selectedUser"
              :options="userOptions"
              label="کاربر"
              outlined
              dense
              clearable
            />
          </div>
          <div class="col-12 col-md-3">
            <q-select
              v-model="selectedAction"
              :options="actionOptions"
              label="نوع فعالیت"
              outlined
              dense
              clearable
            />
          </div>
          <div class="col-12 col-md-3">
            <q-input v-model="dateRange" label="بازه زمانی" outlined dense readonly>
              <template v-slot:prepend>
                <q-icon name="event" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-3">
            <q-input v-model="searchText" placeholder="جستجو..." outlined dense>
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
            </q-input>
          </div>
        </div>
      </q-card-section>
    </q-card>

    <!-- Logs Table -->
    <q-card>
      <q-card-section>
        <div class="row items-center justify-between q-mb-md">
          <div class="text-h6">لاگ‌های ورود و خروج</div>
          <div class="text-caption text-grey-6">
            نمایش {{ filteredLogs.length }} از {{ logs.length }} لاگ
          </div>
        </div>

        <q-table
          :rows="filteredLogs"
          :columns="logColumns"
          row-key="id"
          :pagination="{ rowsPerPage: 20 }"
          :loading="loading"
        >
          <template v-slot:body-cell-user="props">
            <q-td :props="props">
              <div class="row items-center">
                <q-avatar size="32px" class="q-mr-sm">
                  <img :src="props.row.userAvatar" />
                </q-avatar>
                <div>
                  <div class="text-weight-medium">{{ props.value }}</div>
                  <div class="text-caption text-grey-6">{{ props.row.userEmail }}</div>
                </div>
              </div>
            </q-td>
          </template>

          <template v-slot:body-cell-action="props">
            <q-td :props="props">
              <q-chip
                :color="props.value === 'ورود' ? 'positive' : 'negative'"
                text-color="white"
                size="sm"
                :icon="props.value === 'ورود' ? 'login' : 'logout'"
              >
                {{ props.value }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-chip
                :color="props.value === 'موفق' ? 'positive' : 'warning'"
                text-color="white"
                size="sm"
              >
                {{ props.value }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-ip="props">
            <q-td :props="props">
              <div class="text-caption">{{ props.value }}</div>
              <div class="text-caption text-grey-6">{{ props.row.location }}</div>
            </q-td>
          </template>

          <template v-slot:body-cell-details="props">
            <q-td :props="props">
              <q-btn flat round icon="info" color="primary" size="sm">
                <q-tooltip>جزئیات بیشتر</q-tooltip>
              </q-btn>
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const loading = ref(false)
const searchText = ref('')
const selectedUser = ref(null)
const selectedAction = ref(null)
const dateRange = ref('')

const userOptions = [
  { label: 'علی احمدی', value: 'علی احمدی' },
  { label: 'فاطمه محمدی', value: 'فاطمه محمدی' },
  { label: 'محمد رضایی', value: 'محمد رضایی' },
  { label: 'زهرا کریمی', value: 'زهرا کریمی' },
  { label: 'حسین نوری', value: 'حسین نوری' },
]

const actionOptions = [
  { label: 'ورود', value: 'ورود' },
  { label: 'خروج', value: 'خروج' },
]

const logColumns = [
  {
    name: 'user',
    required: true,
    label: 'کاربر',
    align: 'left',
    field: 'userName',
    sortable: true,
  },
  {
    name: 'action',
    label: 'نوع فعالیت',
    field: 'action',
    sortable: true,
  },
  {
    name: 'status',
    label: 'وضعیت',
    field: 'status',
    sortable: true,
  },
  {
    name: 'ip',
    label: 'آدرس IP',
    field: 'ipAddress',
    sortable: true,
  },
  {
    name: 'timestamp',
    label: 'زمان',
    field: 'timestamp',
    sortable: true,
  },
  {
    name: 'details',
    label: 'جزئیات',
    field: 'details',
    align: 'center',
  },
]

const logs = ref([
  {
    id: 1,
    userName: 'علی احمدی',
    userEmail: 'ali.ahmadi@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'ورود',
    status: 'موفق',
    ipAddress: '192.168.1.100',
    location: 'تهران، ایران',
    timestamp: '2024-01-15 14:30:25',
    userAgent: 'Chrome 120.0.0.0',
  },
  {
    id: 2,
    userName: 'فاطمه محمدی',
    userEmail: 'fateme.mohammadi@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/avatar.png',
    action: 'ورود',
    status: 'موفق',
    ipAddress: '192.168.1.101',
    location: 'اصفهان، ایران',
    timestamp: '2024-01-15 14:25:10',
    userAgent: 'Firefox 121.0',
  },
  {
    id: 3,
    userName: 'محمد رضایی',
    userEmail: 'mohammad.rezaei@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'خروج',
    status: 'موفق',
    ipAddress: '192.168.1.102',
    location: 'مشهد، ایران',
    timestamp: '2024-01-15 14:20:15',
    userAgent: 'Safari 17.2',
  },
  {
    id: 4,
    userName: 'زهرا کریمی',
    userEmail: 'zahra.karimi@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/avatar.png',
    action: 'ورود',
    status: 'ناموفق',
    ipAddress: '192.168.1.103',
    location: 'شیراز، ایران',
    timestamp: '2024-01-15 14:15:30',
    userAgent: 'Chrome 120.0.0.0',
  },
  {
    id: 5,
    userName: 'حسین نوری',
    userEmail: 'hossein.nouri@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'ورود',
    status: 'موفق',
    ipAddress: '192.168.1.104',
    location: 'تبریز، ایران',
    timestamp: '2024-01-15 14:10:45',
    userAgent: 'Edge 120.0.0.0',
  },
  {
    id: 6,
    userName: 'علی احمدی',
    userEmail: 'ali.ahmadi@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'خروج',
    status: 'موفق',
    ipAddress: '192.168.1.100',
    location: 'تهران، ایران',
    timestamp: '2024-01-15 13:45:20',
    userAgent: 'Chrome 120.0.0.0',
  },
  {
    id: 7,
    userName: 'فاطمه محمدی',
    userEmail: 'fateme.mohammadi@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/avatar.png',
    action: 'ورود',
    status: 'موفق',
    ipAddress: '192.168.1.101',
    location: 'اصفهان، ایران',
    timestamp: '2024-01-15 13:30:10',
    userAgent: 'Firefox 121.0',
  },
  {
    id: 8,
    userName: 'محمد رضایی',
    userEmail: 'mohammad.rezaei@example.com',
    userAvatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
    action: 'ورود',
    status: 'موفق',
    ipAddress: '192.168.1.102',
    location: 'مشهد، ایران',
    timestamp: '2024-01-15 13:15:25',
    userAgent: 'Safari 17.2',
  },
])

// Computed properties for statistics
const todayLogins = computed(() => {
  return logs.value.filter((log) => log.action === 'ورود' && log.timestamp.includes('2024-01-15'))
    .length
})

const todayLogouts = computed(() => {
  return logs.value.filter((log) => log.action === 'خروج' && log.timestamp.includes('2024-01-15'))
    .length
})

const activeUsers = computed(() => {
  const todayLogins = logs.value.filter(
    (log) => log.action === 'ورود' && log.timestamp.includes('2024-01-15'),
  )
  const todayLogouts = logs.value.filter(
    (log) => log.action === 'خروج' && log.timestamp.includes('2024-01-15'),
  )
  return todayLogins.length - todayLogouts.length
})

const totalLogs = computed(() => logs.value.length)

// Filtered logs
const filteredLogs = computed(() => {
  let filtered = logs.value

  if (selectedUser.value) {
    filtered = filtered.filter((log) => log.userName === selectedUser.value)
  }

  if (selectedAction.value) {
    filtered = filtered.filter((log) => log.action === selectedAction.value)
  }

  if (searchText.value) {
    const search = searchText.value.toLowerCase()
    filtered = filtered.filter(
      (log) =>
        log.userName.toLowerCase().includes(search) ||
        log.userEmail.toLowerCase().includes(search) ||
        log.ipAddress.includes(search),
    )
  }

  return filtered
})

onMounted(async () => {
  try {
    // Simulate loading
    loading.value = true
    await new Promise((resolve) => setTimeout(resolve, 1000))
    loading.value = false
  } catch (error) {
    console.error('Error loading logs:', error)
    loading.value = false
  }
})
</script>

<style lang="scss" scoped>
.logs-page {
  background: #f5f5f5;
  min-height: 100vh;
}

.stat-card {
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
}
</style>
