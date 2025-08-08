<template>
  <q-card class="profile-stats-widget">
    <q-card-section>
      <div class="row items-center justify-between q-mb-md">
        <div class="text-h6">پروفایل کاربری</div>
        <q-btn
          color="primary"
          icon="person"
          label="مشاهده پروفایل"
          size="sm"
          @click="$router.push('/profile')"
        />
      </div>

      <!-- User Info -->
      <div class="row items-center q-mb-md">
        <q-avatar size="60px" class="q-mr-md">
          <img :src="userProfile.avatar" />
        </q-avatar>
        <div>
          <div class="text-h6">{{ userProfile.fullName }}</div>
          <div class="text-caption text-grey-6">{{ userProfile.role }}</div>
          <q-chip
            :color="userProfile.status === 'فعال' ? 'positive' : 'negative'"
            text-color="white"
            size="sm"
            class="q-mt-xs"
          >
            {{ userProfile.status }}
          </q-chip>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="row q-gutter-sm q-mb-md">
        <div class="col-6">
          <div class="text-center">
            <div class="text-h6 text-primary">{{ userStats.totalLogins }}</div>
            <div class="text-caption text-grey-6">کل ورودها</div>
          </div>
        </div>
        <div class="col-6">
          <div class="text-center">
            <div class="text-h6 text-secondary">{{ userStats.totalActions }}</div>
            <div class="text-caption text-grey-6">عملیات انجام شده</div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="recent-activity">
        <div class="text-subtitle2 q-mb-sm">آخرین فعالیت‌ها</div>
        <div v-for="activity in recentActivities" :key="activity.id" class="activity-item q-mb-sm">
          <div class="row items-center">
            <q-icon :name="activity.icon" :color="activity.color" size="sm" class="q-mr-sm" />
            <div class="flex-grow-1">
              <div class="text-caption">{{ activity.title }}</div>
              <div class="text-caption text-grey-6">{{ activity.time }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="text-center q-mt-md">
        <q-btn
          flat
          color="primary"
          label="مشاهده پروفایل کامل"
          icon="expand_more"
          @click="$router.push('/profile')"
        />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { ref, computed } from 'vue'

// Sample user profile data
const userProfile = ref({
  fullName: 'علی احمدی',
  role: 'مدیر سیستم',
  status: 'فعال',
  avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
})

// Sample user statistics
const userStats = ref({
  totalLogins: 156,
  totalActions: 89,
})

// Sample recent activities
const activities = ref([
  {
    id: 1,
    title: 'ورود به سیستم',
    time: '2 دقیقه پیش',
    icon: 'login',
    color: 'positive',
  },
  {
    id: 2,
    title: 'ویرایش محصول',
    time: '15 دقیقه پیش',
    icon: 'edit',
    color: 'primary',
  },
  {
    id: 3,
    title: 'افزودن کاربر جدید',
    time: '1 ساعت پیش',
    icon: 'person_add',
    color: 'secondary',
  },
  {
    id: 4,
    title: 'تغییر رمز عبور',
    time: '2 ساعت پیش',
    icon: 'lock',
    color: 'warning',
  },
])

// Get recent activities (last 3)
const recentActivities = computed(() => {
  return activities.value.slice(0, 3)
})
</script>

<style lang="scss" scoped>
.profile-stats-widget {
  height: 400px;
}

.recent-activity {
  max-height: 150px;
  overflow-y: auto;
}

.activity-item {
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
}

.recent-activity::-webkit-scrollbar {
  width: 4px;
}

.recent-activity::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.recent-activity::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 2px;
}

.recent-activity::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
