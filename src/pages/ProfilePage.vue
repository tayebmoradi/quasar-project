<template>
  <q-page class="profile-page q-pa-md">
    <div class="row q-gutter-lg">
      <!-- Profile Card -->
      <div class="col-12 col-lg-4">
        <q-card class="profile-card">
          <q-card-section class="text-center">
            <div class="profile-avatar q-mb-md">
              <q-avatar size="120px" class="q-mb-md">
                <img :src="userProfile.avatar" />
                <q-btn
                  round
                  flat
                  dense
                  icon="edit"
                  color="white"
                  class="absolute-bottom-right bg-primary"
                  @click="editAvatar = true"
                />
              </q-avatar>
            </div>

            <div class="text-h5 q-mb-xs">{{ userProfile.fullName }}</div>
            <div class="text-subtitle1 text-grey-6 q-mb-md">{{ userProfile.role }}</div>

            <q-chip
              :color="userProfile.status === 'فعال' ? 'positive' : 'negative'"
              text-color="white"
              size="md"
              class="q-mb-md"
            >
              {{ userProfile.status }}
            </q-chip>

            <div class="profile-info q-mt-lg">
              <div class="row q-gutter-sm">
                <div class="col-6">
                  <div class="text-caption text-grey-6">آخرین ورود</div>
                  <div class="text-body2">{{ userProfile.lastLogin }}</div>
                </div>
                <div class="col-6">
                  <div class="text-caption text-grey-6">تاریخ عضویت</div>
                  <div class="text-body2">{{ userProfile.joinDate }}</div>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Quick Stats -->
        <q-card class="q-mt-md">
          <q-card-section>
            <div class="text-h6 q-mb-md">آمار فعالیت</div>
            <div class="row q-gutter-md">
              <div class="col-6 text-center">
                <div class="text-h5 text-primary">{{ userStats.totalLogins }}</div>
                <div class="text-caption text-grey-6">کل ورودها</div>
              </div>
              <div class="col-6 text-center">
                <div class="text-h5 text-secondary">{{ userStats.totalActions }}</div>
                <div class="text-caption text-grey-6">عملیات انجام شده</div>
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Main Content -->
      <div class="col-12 col-lg-8">
        <!-- Tabs -->
        <q-card>
          <q-tabs
            v-model="activeTab"
            dense
            class="text-grey"
            active-color="primary"
            indicator-color="primary"
            align="justify"
            narrow-indicator
          >
            <q-tab name="personal" icon="person" label="اطلاعات شخصی" />
            <q-tab name="security" icon="security" label="امنیت" />
            <q-tab name="preferences" icon="settings" label="تنظیمات" />
            <q-tab name="activity" icon="timeline" label="فعالیت‌ها" />
          </q-tabs>

          <q-separator />

          <q-tab-panels v-model="activeTab" animated>
            <!-- Personal Information Tab -->
            <q-tab-panel name="personal">
              <div class="text-h6 q-mb-lg">اطلاعات شخصی</div>

              <q-form @submit="savePersonalInfo" class="q-gutter-md">
                <div class="row q-gutter-md">
                  <div class="col-12 col-md-6">
                    <q-input
                      v-model="personalForm.firstName"
                      label="نام"
                      outlined
                      :rules="[(val) => !!val || 'نام الزامی است']"
                    />
                  </div>
                  <div class="col-12 col-md-6">
                    <q-input
                      v-model="personalForm.lastName"
                      label="نام خانوادگی"
                      outlined
                      :rules="[(val) => !!val || 'نام خانوادگی الزامی است']"
                    />
                  </div>
                </div>

                <div class="row q-gutter-md">
                  <div class="col-12 col-md-6">
                    <q-input
                      v-model="personalForm.email"
                      label="ایمیل"
                      type="email"
                      outlined
                      :rules="[
                        (val) => !!val || 'ایمیل الزامی است',
                        (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'ایمیل معتبر نیست',
                      ]"
                    />
                  </div>
                  <div class="col-12 col-md-6">
                    <q-input
                      v-model="personalForm.phone"
                      label="شماره تلفن"
                      outlined
                      mask="(###) ### - ####"
                    />
                  </div>
                </div>

                <q-input
                  v-model="personalForm.bio"
                  label="درباره من"
                  type="textarea"
                  outlined
                  rows="3"
                />

                <div class="row q-gutter-md">
                  <div class="col-12 col-md-6">
                    <q-select
                      v-model="personalForm.language"
                      :options="languageOptions"
                      label="زبان"
                      outlined
                    />
                  </div>
                  <div class="col-12 col-md-6">
                    <q-select
                      v-model="personalForm.timezone"
                      :options="timezoneOptions"
                      label="منطقه زمانی"
                      outlined
                    />
                  </div>
                </div>

                <div class="row justify-end q-gutter-sm">
                  <q-btn label="انصراف" color="grey" flat />
                  <q-btn label="ذخیره تغییرات" type="submit" color="primary" />
                </div>
              </q-form>
            </q-tab-panel>

            <!-- Security Tab -->
            <q-tab-panel name="security">
              <div class="text-h6 q-mb-lg">تنظیمات امنیتی</div>

              <!-- Change Password -->
              <q-card class="q-mb-md">
                <q-card-section>
                  <div class="text-subtitle1 q-mb-md">تغییر رمز عبور</div>

                  <q-form @submit="changePassword" class="q-gutter-md">
                    <q-input
                      v-model="passwordForm.currentPassword"
                      label="رمز عبور فعلی"
                      type="password"
                      outlined
                      :rules="[(val) => !!val || 'رمز عبور فعلی الزامی است']"
                    />

                    <q-input
                      v-model="passwordForm.newPassword"
                      label="رمز عبور جدید"
                      type="password"
                      outlined
                      :rules="[
                        (val) => !!val || 'رمز عبور جدید الزامی است',
                        (val) => val.length >= 8 || 'رمز عبور باید حداقل 8 کاراکتر باشد',
                      ]"
                    />

                    <q-input
                      v-model="passwordForm.confirmPassword"
                      label="تأیید رمز عبور جدید"
                      type="password"
                      outlined
                      :rules="[
                        (val) => !!val || 'تأیید رمز عبور الزامی است',
                        (val) => val === passwordForm.newPassword || 'رمز عبورها مطابقت ندارند',
                      ]"
                    />

                    <q-btn label="تغییر رمز عبور" type="submit" color="primary" />
                  </q-form>
                </q-card-section>
              </q-card>

              <!-- Two-Factor Authentication -->
              <q-card class="q-mb-md">
                <q-card-section>
                  <div class="row items-center justify-between">
                    <div>
                      <div class="text-subtitle1">احراز هویت دو مرحله‌ای</div>
                      <div class="text-caption text-grey-6">
                        امنیت حساب کاربری خود را افزایش دهید
                      </div>
                    </div>
                    <q-toggle
                      v-model="securitySettings.twoFactor"
                      color="primary"
                      @update:model-value="toggleTwoFactor"
                    />
                  </div>
                </q-card-section>
              </q-card>

              <!-- Login Sessions -->
              <q-card>
                <q-card-section>
                  <div class="text-subtitle1 q-mb-md">جلسات ورود</div>

                  <q-list>
                    <q-item v-for="session in loginSessions" :key="session.id">
                      <q-item-section avatar>
                        <q-icon :name="session.device === 'mobile' ? 'smartphone' : 'computer'" />
                      </q-item-section>
                      <q-item-section>
                        <q-item-label>{{ session.deviceName }}</q-item-label>
                        <q-item-label caption>
                          {{ session.location }} - {{ session.lastActivity }}
                        </q-item-label>
                      </q-item-section>
                      <q-item-section side>
                        <q-btn
                          flat
                          round
                          icon="logout"
                          color="negative"
                          size="sm"
                          @click="logoutSession(session.id)"
                        >
                          <q-tooltip>خروج از این جلسه</q-tooltip>
                        </q-btn>
                      </q-item-section>
                    </q-item>
                  </q-list>
                </q-card-section>
              </q-card>
            </q-tab-panel>

            <!-- Preferences Tab -->
            <q-tab-panel name="preferences">
              <div class="text-h6 q-mb-lg">تنظیمات شخصی</div>

              <!-- Notifications -->
              <q-card class="q-mb-md">
                <q-card-section>
                  <div class="text-subtitle1 q-mb-md">اعلان‌ها</div>

                  <div class="q-gutter-md">
                    <div class="row items-center justify-between">
                      <div>
                        <div class="text-body1">اعلان‌های ایمیل</div>
                        <div class="text-caption text-grey-6">دریافت اعلان‌ها از طریق ایمیل</div>
                      </div>
                      <q-toggle v-model="preferences.emailNotifications" color="primary" />
                    </div>

                    <div class="row items-center justify-between">
                      <div>
                        <div class="text-body1">اعلان‌های سیستم</div>
                        <div class="text-caption text-grey-6">نمایش اعلان‌ها در سیستم</div>
                      </div>
                      <q-toggle v-model="preferences.systemNotifications" color="primary" />
                    </div>

                    <div class="row items-center justify-between">
                      <div>
                        <div class="text-body1">اعلان‌های امنیتی</div>
                        <div class="text-caption text-grey-6">هشدارهای امنیتی مهم</div>
                      </div>
                      <q-toggle v-model="preferences.securityNotifications" color="primary" />
                    </div>
                  </div>
                </q-card-section>
              </q-card>

              <!-- Privacy -->
              <q-card class="q-mb-md">
                <q-card-section>
                  <div class="text-subtitle1 q-mb-md">حریم خصوصی</div>

                  <div class="q-gutter-md">
                    <div class="row items-center justify-between">
                      <div>
                        <div class="text-body1">نمایش پروفایل عمومی</div>
                        <div class="text-caption text-grey-6">
                          اجازه مشاهده پروفایل به سایر کاربران
                        </div>
                      </div>
                      <q-toggle v-model="preferences.publicProfile" color="primary" />
                    </div>

                    <div class="row items-center justify-between">
                      <div>
                        <div class="text-body1">نمایش وضعیت آنلاین</div>
                        <div class="text-caption text-grey-6">نمایش وضعیت آنلاین بودن</div>
                      </div>
                      <q-toggle v-model="preferences.showOnlineStatus" color="primary" />
                    </div>
                  </div>
                </q-card-section>
              </q-card>

              <!-- Theme -->
              <q-card>
                <q-card-section>
                  <div class="text-subtitle1 q-mb-md">ظاهر</div>

                  <div class="q-gutter-md">
                    <q-select
                      v-model="preferences.theme"
                      :options="themeOptions"
                      label="تم"
                      outlined
                    />

                    <q-select
                      v-model="preferences.density"
                      :options="densityOptions"
                      label="تراکم رابط کاربری"
                      outlined
                    />
                  </div>
                </q-card-section>
              </q-card>

              <div class="row justify-end q-gutter-sm q-mt-md">
                <q-btn label="انصراف" color="grey" flat />
                <q-btn label="ذخیره تنظیمات" color="primary" @click="savePreferences" />
              </div>
            </q-tab-panel>

            <!-- Activity Tab -->
            <q-tab-panel name="activity">
              <div class="text-h6 q-mb-lg">فعالیت‌های اخیر</div>

              <q-timeline color="primary">
                <q-timeline-entry
                  v-for="activity in userActivities"
                  :key="activity.id"
                  :title="activity.title"
                  :subtitle="activity.time"
                  :icon="activity.icon"
                  :color="activity.color"
                >
                  <div>{{ activity.description }}</div>
                  <div class="text-caption text-grey-6 q-mt-xs">
                    {{ activity.details }}
                  </div>
                </q-timeline-entry>
              </q-timeline>
            </q-tab-panel>
          </q-tab-panels>
        </q-card>
      </div>
    </div>

    <!-- Avatar Edit Dialog -->
    <q-dialog v-model="editAvatar">
      <q-card style="min-width: 400px">
        <q-card-section>
          <div class="text-h6">تغییر تصویر پروفایل</div>
        </q-card-section>

        <q-card-section>
          <ImageUploader v-model="userProfile.avatar" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="انصراف" v-close-popup />
          <q-btn color="primary" label="ذخیره" @click="saveAvatar" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import ImageUploader from 'components/ImageUploader.vue'
import apiService from 'services/api.js'

const $q = useQuasar()

// Reactive data
const activeTab = ref('personal')
const editAvatar = ref(false)

// User profile data
const userProfile = ref({
  fullName: 'علی احمدی',
  role: 'مدیر سیستم',
  status: 'فعال',
  avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
  lastLogin: '2024-01-15 14:30',
  joinDate: '2023-03-15',
})

// User statistics
const userStats = ref({
  totalLogins: 156,
  totalActions: 89,
})

// Personal information form
const personalForm = reactive({
  firstName: 'علی',
  lastName: 'احمدی',
  email: 'ali.ahmadi@example.com',
  phone: '(0912) 345 - 6789',
  bio: 'مدیر سیستم با 5 سال تجربه در زمینه مدیریت پروژه‌های نرم‌افزاری',
  language: 'فارسی',
  timezone: 'Asia/Tehran',
})

// Password form
const passwordForm = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

// Security settings
const securitySettings = reactive({
  twoFactor: false,
})

// Preferences
const preferences = reactive({
  emailNotifications: true,
  systemNotifications: true,
  securityNotifications: true,
  publicProfile: false,
  showOnlineStatus: true,
  theme: 'light',
  density: 'comfortable',
})

// Login sessions
const loginSessions = ref([
  {
    id: 1,
    device: 'desktop',
    deviceName: 'Windows 10 - Chrome',
    location: 'تهران، ایران',
    lastActivity: '2 دقیقه پیش',
  },
  {
    id: 2,
    device: 'mobile',
    deviceName: 'iPhone 15 - Safari',
    location: 'اصفهان، ایران',
    lastActivity: '1 ساعت پیش',
  },
  {
    id: 3,
    device: 'desktop',
    deviceName: 'MacBook Pro - Firefox',
    location: 'مشهد، ایران',
    lastActivity: '3 ساعت پیش',
  },
])

// User activities
const userActivities = ref([
  {
    id: 1,
    title: 'ورود به سیستم',
    description: 'ورود موفق به حساب کاربری',
    details: 'IP: 192.168.1.100 - مرورگر: Chrome 120.0.0.0',
    time: '2 دقیقه پیش',
    icon: 'login',
    color: 'positive',
  },
  {
    id: 2,
    title: 'ویرایش محصول',
    description: 'محصول "لپ‌تاپ Dell XPS 13" ویرایش شد',
    details: 'قیمت و موجودی بروزرسانی شد',
    time: '15 دقیقه پیش',
    icon: 'edit',
    color: 'primary',
  },
  {
    id: 3,
    title: 'افزودن کاربر جدید',
    description: 'کاربر "فاطمه محمدی" به سیستم اضافه شد',
    details: 'نقش: کاربر عادی - ایمیل: fateme@example.com',
    time: '1 ساعت پیش',
    icon: 'person_add',
    color: 'secondary',
  },
  {
    id: 4,
    title: 'تغییر رمز عبور',
    description: 'رمز عبور با موفقیت تغییر یافت',
    details: 'تغییر از طریق تنظیمات امنیتی',
    time: '2 ساعت پیش',
    icon: 'lock',
    color: 'warning',
  },
])

// Options
const languageOptions = ['فارسی', 'English', 'العربية', 'Français']

const timezoneOptions = ['Asia/Tehran', 'UTC', 'America/New_York', 'Europe/London']

const themeOptions = [
  { label: 'روشن', value: 'light' },
  { label: 'تیره', value: 'dark' },
  { label: 'خودکار', value: 'auto' },
]

const densityOptions = [
  { label: 'راحت', value: 'comfortable' },
  { label: 'فشرده', value: 'compact' },
  { label: 'بسیار فشرده', value: 'dense' },
]

// Methods
const savePersonalInfo = async () => {
  try {
    const response = await apiService.updateProfile(personalForm)
    if (response.success) {
      $q.notify({
        type: 'positive',
        message: 'اطلاعات شخصی با موفقیت بروزرسانی شد',
      })
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در بروزرسانی اطلاعات: ' + error.message,
    })
  }
}

const changePassword = async () => {
  try {
    const response = await apiService.changePassword(passwordForm)
    if (response.success) {
      $q.notify({
        type: 'positive',
        message: 'رمز عبور با موفقیت تغییر یافت',
      })
      // Reset form
      passwordForm.currentPassword = ''
      passwordForm.newPassword = ''
      passwordForm.confirmPassword = ''
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در تغییر رمز عبور: ' + error.message,
    })
  }
}

const toggleTwoFactor = async (enabled) => {
  try {
    const response = await apiService.toggleTwoFactor(enabled)
    if (response.success) {
      $q.notify({
        type: 'positive',
        message: `احراز هویت دو مرحله‌ای ${enabled ? 'فعال' : 'غیرفعال'} شد`,
      })
    }
  } catch (error) {
    // Revert toggle on error
    securitySettings.twoFactor = !enabled
    $q.notify({
      type: 'negative',
      message: 'خطا در تغییر تنظیمات: ' + error.message,
    })
  }
}

const logoutSession = async (sessionId) => {
  try {
    const result = await $q.dialog({
      title: 'تأیید خروج',
      message: 'آیا از خروج از این جلسه اطمینان دارید؟',
      cancel: true,
      persistent: true,
    })

    if (result) {
      const response = await apiService.logoutSession(sessionId)
      if (response.success) {
        loginSessions.value = loginSessions.value.filter((s) => s.id !== sessionId)
        $q.notify({
          type: 'positive',
          message: 'جلسه با موفقیت بسته شد',
        })
      }
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در بستن جلسه: ' + error.message,
    })
  }
}

const savePreferences = async () => {
  try {
    const response = await apiService.updatePreferences(preferences)
    if (response.success) {
      $q.notify({
        type: 'positive',
        message: 'تنظیمات با موفقیت ذخیره شد',
      })
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در ذخیره تنظیمات: ' + error.message,
    })
  }
}

const saveAvatar = async () => {
  try {
    const response = await apiService.updateAvatar(userProfile.value.avatar)
    if (response.success) {
      $q.notify({
        type: 'positive',
        message: 'تصویر پروفایل با موفقیت بروزرسانی شد',
      })
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در بروزرسانی تصویر: ' + error.message,
    })
  }
}

onMounted(async () => {
  try {
    // Load user profile data
    const [profileResponse, statsResponse, activitiesResponse] = await Promise.all([
      apiService.getUserProfile(),
      apiService.getUserStats(),
      apiService.getUserActivities(),
    ])

    if (profileResponse.success) {
      Object.assign(userProfile.value, profileResponse.data)
      Object.assign(personalForm, profileResponse.data)
    }

    if (statsResponse.success) {
      Object.assign(userStats.value, statsResponse.data)
    }

    if (activitiesResponse.success) {
      userActivities.value = activitiesResponse.data
    }
  } catch (error) {
    console.error('Error loading profile data:', error)
  }
})
</script>

<style lang="scss" scoped>
.profile-page {
  background: #f5f5f5;
  min-height: 100vh;
}

.profile-card {
  .profile-avatar {
    position: relative;
  }
}

.q-timeline {
  .q-timeline__content {
    padding: 8px 0;
  }
}
</style>
