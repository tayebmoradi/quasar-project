<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title>
          <div class="row items-center">
            <q-icon name="dashboard" size="2rem" class="q-mr-sm" />
            <span class="text-h6">پنل مدیریت</span>
          </div>
        </q-toolbar-title>

        <div class="row items-center q-gutter-sm">
          <q-btn flat round icon="notifications" aria-label="Notifications">
            <q-badge color="red" floating>3</q-badge>
          </q-btn>
          <q-btn flat round icon="account_circle" aria-label="Profile" to="/dashboard/profile" />
          <q-btn flat round icon="logout" aria-label="Logout" @click="handleLogout" />
          <div class="text-caption">{{ user?.fullName || 'کاربر' }}</div>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="bg-grey-1">
      <q-list>
        <q-item-label header class="text-weight-bold">منوی اصلی</q-item-label>

        <q-item clickable v-ripple to="/dashboard" exact>
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>داشبورد</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/dashboard/users">
          <q-item-section avatar>
            <q-icon name="people" />
          </q-item-section>
          <q-item-section>کاربران</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/dashboard/products">
          <q-item-section avatar>
            <q-icon name="inventory" />
          </q-item-section>
          <q-item-section>محصولات</q-item-section>
        </q-item>

        <q-item clickable v-ripple to="/dashboard/logs">
          <q-item-section avatar>
            <q-icon name="list_alt" />
          </q-item-section>
          <q-item-section>لاگ‌های سیستم</q-item-section>
        </q-item>

        <q-item clickable v-ripple>
          <q-item-section avatar>
            <q-icon name="analytics" />
          </q-item-section>
          <q-item-section>گزارشات</q-item-section>
        </q-item>

        <q-separator class="q-my-md" />

        <q-item-label header class="text-weight-bold">تنظیمات</q-item-label>

        <q-item clickable v-ripple>
          <q-item-section avatar>
            <q-icon name="settings" />
          </q-item-section>
          <q-item-section>تنظیمات سیستم</q-item-section>
        </q-item>

        <q-item clickable v-ripple>
          <q-item-section avatar>
            <q-icon name="security" />
          </q-item-section>
          <q-item-section>امنیت</q-item-section>
        </q-item>

        <q-item clickable v-ripple>
          <q-item-section avatar>
            <q-icon name="help" />
          </q-item-section>
          <q-item-section>راهنما</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth.js'

const leftDrawerOpen = ref(false)
const { user, logout } = useAuth()

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

const handleLogout = async () => {
  await logout()
}
</script>

<style lang="scss" scoped>
.q-drawer {
  .q-item {
    border-radius: 8px;
    margin: 2px 8px;

    &:hover {
      background: rgba(0, 0, 0, 0.05);
    }

    &.q-router-link-active {
      background: var(--q-primary);
      color: white;
    }
  }
}

.q-header {
  .q-toolbar {
    min-height: 64px;
  }
}
</style>
