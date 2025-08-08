<template>
  <q-page class="users-page q-pa-md">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h4 class="text-h4 q-mb-xs">مدیریت کاربران</h4>
        <p class="text-grey-6 q-ma-none">مدیریت و مشاهده کاربران سیستم</p>
      </div>
      <q-btn color="primary" icon="add" label="افزودن کاربر جدید" />
    </div>

    <!-- User Statistics -->
    <div class="row q-gutter-md q-mb-lg">
      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-blue text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کاربران فعال</div>
                <div class="text-h4 q-mt-sm">1,156</div>
              </div>
              <q-icon name="person" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-green text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کاربران جدید</div>
                <div class="text-h4 q-mt-sm">23</div>
              </div>
              <q-icon name="person_add" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-orange text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کاربران غیرفعال</div>
                <div class="text-h4 q-mt-sm">78</div>
              </div>
              <q-icon name="person_off" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-purple text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">مدیران</div>
                <div class="text-h4 q-mt-sm">12</div>
              </div>
              <q-icon name="admin_panel_settings" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Users Table -->
    <q-card>
      <q-card-section>
        <div class="row items-center justify-between q-mb-md">
          <div class="text-h6">لیست کاربران</div>
          <q-input
            v-model="searchText"
            placeholder="جستجو در کاربران..."
            dense
            outlined
            style="width: 300px"
          >
            <template v-slot:prepend>
              <q-icon name="search" />
            </template>
          </q-input>
        </div>

        <q-table
          :rows="users"
          :columns="userColumns"
          row-key="id"
          :pagination="{ rowsPerPage: 10 }"
          :filter="searchText"
        >
          <template v-slot:body-cell-avatar="props">
            <q-td :props="props">
              <q-avatar size="40px">
                <img :src="props.value" />
              </q-avatar>
            </q-td>
          </template>

          <template v-slot:body-cell-status="props">
            <q-td :props="props">
              <q-chip
                :color="props.value === 'فعال' ? 'positive' : 'negative'"
                text-color="white"
                size="sm"
              >
                {{ props.value }}
              </q-chip>
            </q-td>
          </template>

          <template v-slot:body-cell-actions="props">
            <q-td :props="props">
              <q-btn flat round icon="edit" color="primary" size="sm" />
              <q-btn flat round icon="delete" color="negative" size="sm" />
            </q-td>
          </template>
        </q-table>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'

const searchText = ref('')

const userColumns = [
  {
    name: 'avatar',
    label: 'تصویر',
    field: 'avatar',
    align: 'center',
  },
  {
    name: 'name',
    required: true,
    label: 'نام و نام خانوادگی',
    align: 'left',
    field: 'name',
    sortable: true,
  },
  {
    name: 'email',
    label: 'ایمیل',
    field: 'email',
    sortable: true,
  },
  {
    name: 'role',
    label: 'نقش',
    field: 'role',
    sortable: true,
  },
  {
    name: 'status',
    label: 'وضعیت',
    field: 'status',
    sortable: true,
  },
  {
    name: 'lastLogin',
    label: 'آخرین ورود',
    field: 'lastLogin',
    sortable: true,
  },
  {
    name: 'actions',
    label: 'عملیات',
    field: 'actions',
    align: 'center',
  },
]

const users = ref([
  {
    id: 1,
    name: 'علی احمدی',
    email: 'ali.ahmadi@example.com',
    role: 'مدیر',
    status: 'فعال',
    lastLogin: '2024-01-15 14:30',
    avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
  },
  {
    id: 2,
    name: 'فاطمه محمدی',
    email: 'fateme.mohammadi@example.com',
    role: 'کاربر',
    status: 'فعال',
    lastLogin: '2024-01-15 12:15',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
  },
  {
    id: 3,
    name: 'محمد رضایی',
    email: 'mohammad.rezaei@example.com',
    role: 'کاربر',
    status: 'غیرفعال',
    lastLogin: '2024-01-10 09:45',
    avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
  },
  {
    id: 4,
    name: 'زهرا کریمی',
    email: 'zahra.karimi@example.com',
    role: 'کاربر',
    status: 'فعال',
    lastLogin: '2024-01-15 16:20',
    avatar: 'https://cdn.quasar.dev/img/avatar.png',
  },
  {
    id: 5,
    name: 'حسین نوری',
    email: 'hossein.nouri@example.com',
    role: 'مدیر',
    status: 'فعال',
    lastLogin: '2024-01-15 11:30',
    avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
  },
])
</script>

<style lang="scss" scoped>
.users-page {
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
