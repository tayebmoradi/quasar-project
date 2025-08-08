<template>
  <q-page class="login-page flex flex-center">
    <div class="login-container">
      <!-- Login Card -->
      <q-card class="login-card">
        <q-card-section class="text-center q-pb-none">
          <div class="login-header">
            <q-icon name="dashboard" size="4rem" color="primary" class="q-mb-md" />
            <div class="text-h4 q-mb-xs">خوش آمدید</div>
            <div class="text-subtitle1 text-grey-6">لطفاً وارد حساب کاربری خود شوید</div>
          </div>
        </q-card-section>

        <q-card-section>
          <q-form @submit="handleLogin" class="q-gutter-md">
            <!-- Email/Username Field -->
            <q-input
              v-model="loginForm.username"
              label="نام کاربری یا ایمیل"
              outlined
              :rules="[
                (val) => !!val || 'نام کاربری یا ایمیل الزامی است',
                (val) => val.length >= 3 || 'حداقل 3 کاراکتر وارد کنید',
              ]"
              :error="!!loginErrors.username"
              :error-message="loginErrors.username"
            >
              <template v-slot:prepend>
                <q-icon name="person" />
              </template>
            </q-input>

            <!-- Password Field -->
            <q-input
              v-model="loginForm.password"
              label="رمز عبور"
              :type="showPassword ? 'text' : 'password'"
              outlined
              :rules="[
                (val) => !!val || 'رمز عبور الزامی است',
                (val) => val.length >= 6 || 'رمز عبور باید حداقل 6 کاراکتر باشد',
              ]"
              :error="!!loginErrors.password"
              :error-message="loginErrors.password"
            >
              <template v-slot:prepend>
                <q-icon name="lock" />
              </template>
              <template v-slot:append>
                <q-icon
                  :name="showPassword ? 'visibility_off' : 'visibility'"
                  class="cursor-pointer"
                  @click="showPassword = !showPassword"
                />
              </template>
            </q-input>

            <!-- Remember Me & Forgot Password -->
            <div class="row items-center justify-between">
              <q-checkbox
                v-model="loginForm.rememberMe"
                label="مرا به خاطر بسپار"
                color="primary"
              />
              <q-btn
                flat
                color="primary"
                label="فراموشی رمز عبور"
                no-caps
                @click="showForgotPassword = true"
              />
            </div>

            <!-- Login Button -->
            <q-btn
              :loading="loading"
              type="submit"
              color="primary"
              size="lg"
              class="full-width q-mt-md"
              :label="loading ? 'در حال ورود...' : 'ورود به سیستم'"
            >
              <template v-slot:loading>
                <q-spinner-dots />
              </template>
            </q-btn>

            <!-- Divider -->
            <div class="row items-center q-my-md">
              <q-separator class="flex-grow-1" />
              <span class="q-px-md text-grey-6">یا</span>
              <q-separator class="flex-grow-1" />
            </div>

            <!-- Social Login Buttons -->
            <div class="row q-gutter-sm">
              <q-btn
                outline
                color="blue"
                icon="fab fa-google"
                label="Google"
                class="flex-grow-1"
                @click="socialLogin('google')"
              />
              <q-btn
                outline
                color="blue-9"
                icon="fab fa-facebook"
                label="Facebook"
                class="flex-grow-1"
                @click="socialLogin('facebook')"
              />
            </div>
          </q-form>
        </q-card-section>

        <q-card-section class="text-center q-pt-none">
          <div class="text-body2 text-grey-6">
            حساب کاربری ندارید؟
            <q-btn flat color="primary" label="ثبت نام کنید" no-caps @click="showRegister = true" />
          </div>
        </q-card-section>
      </q-card>

      <!-- Demo Credentials -->
      <q-card class="demo-card q-mt-md">
        <q-card-section>
          <div class="text-subtitle2 q-mb-sm">اطلاعات تست:</div>
          <div class="text-caption">
            <strong>نام کاربری:</strong> admin<br />
            <strong>رمز عبور:</strong> 123456
          </div>
        </q-card-section>
      </q-card>
    </div>

    <!-- Forgot Password Dialog -->
    <q-dialog v-model="showForgotPassword" persistent>
      <q-card style="min-width: 400px">
        <q-card-section class="row items-center">
          <div class="text-h6">بازیابی رمز عبور</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-form @submit="handleForgotPassword" class="q-gutter-md">
            <q-input
              v-model="forgotPasswordForm.email"
              label="ایمیل"
              type="email"
              outlined
              :rules="[
                (val) => !!val || 'ایمیل الزامی است',
                (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'ایمیل معتبر نیست',
              ]"
            >
              <template v-slot:prepend>
                <q-icon name="email" />
              </template>
            </q-input>

            <div class="row justify-end q-gutter-sm">
              <q-btn label="انصراف" color="grey" v-close-popup />
              <q-btn
                :loading="forgotPasswordLoading"
                label="ارسال لینک بازیابی"
                type="submit"
                color="primary"
              />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Register Dialog -->
    <q-dialog v-model="showRegister" persistent>
      <q-card style="min-width: 500px">
        <q-card-section class="row items-center">
          <div class="text-h6">ثبت نام</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-form @submit="handleRegister" class="q-gutter-md">
            <div class="row q-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  v-model="registerForm.firstName"
                  label="نام"
                  outlined
                  :rules="[(val) => !!val || 'نام الزامی است']"
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  v-model="registerForm.lastName"
                  label="نام خانوادگی"
                  outlined
                  :rules="[(val) => !!val || 'نام خانوادگی الزامی است']"
                />
              </div>
            </div>

            <q-input
              v-model="registerForm.email"
              label="ایمیل"
              type="email"
              outlined
              :rules="[
                (val) => !!val || 'ایمیل الزامی است',
                (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'ایمیل معتبر نیست',
              ]"
            >
              <template v-slot:prepend>
                <q-icon name="email" />
              </template>
            </q-input>

            <q-input
              v-model="registerForm.password"
              label="رمز عبور"
              :type="showRegisterPassword ? 'text' : 'password'"
              outlined
              :rules="[
                (val) => !!val || 'رمز عبور الزامی است',
                (val) => val.length >= 8 || 'رمز عبور باید حداقل 8 کاراکتر باشد',
              ]"
            >
              <template v-slot:prepend>
                <q-icon name="lock" />
              </template>
              <template v-slot:append>
                <q-icon
                  :name="showRegisterPassword ? 'visibility_off' : 'visibility'"
                  class="cursor-pointer"
                  @click="showRegisterPassword = !showRegisterPassword"
                />
              </template>
            </q-input>

            <q-input
              v-model="registerForm.confirmPassword"
              label="تأیید رمز عبور"
              :type="showRegisterPassword ? 'text' : 'password'"
              outlined
              :rules="[
                (val) => !!val || 'تأیید رمز عبور الزامی است',
                (val) => val === registerForm.password || 'رمز عبورها مطابقت ندارند',
              ]"
            >
              <template v-slot:prepend>
                <q-icon name="lock" />
              </template>
            </q-input>

            <q-checkbox
              v-model="registerForm.agreeTerms"
              label="موافقت با قوانین و شرایط"
              color="primary"
              :rules="[(val) => val || 'لطفاً با قوانین موافقت کنید']"
            />

            <div class="row justify-end q-gutter-sm">
              <q-btn label="انصراف" color="grey" v-close-popup />
              <q-btn :loading="registerLoading" label="ثبت نام" type="submit" color="primary" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuth } from '../composables/useAuth.js'
import apiService from '../services/api.js'

const router = useRouter()
const $q = useQuasar()
const { login } = useAuth()

// Reactive data
const loading = ref(false)
const showPassword = ref(false)
const showRegisterPassword = ref(false)
const showForgotPassword = ref(false)
const showRegister = ref(false)
const forgotPasswordLoading = ref(false)
const registerLoading = ref(false)

// Login form
const loginForm = reactive({
  username: '',
  password: '',
  rememberMe: false,
})

// Login errors
const loginErrors = reactive({
  username: '',
  password: '',
  general: '',
})

// Forgot password form
const forgotPasswordForm = reactive({
  email: '',
})

// Register form
const registerForm = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
})

// Methods
const handleLogin = async () => {
  try {
    loading.value = true
    loginErrors.username = ''
    loginErrors.password = ''
    loginErrors.general = ''

    const result = await login(loginForm)

    if (result.success) {
      // Redirect to dashboard
      router.push('/dashboard')
    } else {
      loginErrors.general = result.message || 'خطا در ورود'
    }
  } catch (error) {
    console.error('Login error:', error)
    loginErrors.general = 'خطا در اتصال به سرور'
  } finally {
    loading.value = false
  }
}

const handleForgotPassword = async () => {
  try {
    forgotPasswordLoading.value = true

    const result = await apiService.forgotPassword(forgotPasswordForm.email)

    if (result.success) {
      showForgotPassword.value = false
      forgotPasswordForm.email = ''
      $q.notify({
        type: 'positive',
        message: 'ایمیل بازنشانی رمز عبور ارسال شد',
      })
    } else {
      $q.notify({
        type: 'negative',
        message: result.message || 'خطا در ارسال ایمیل',
      })
    }
  } catch (error) {
    console.error('Forgot password error:', error)
    $q.notify({
      type: 'negative',
      message: 'خطا در اتصال به سرور',
    })
  } finally {
    forgotPasswordLoading.value = false
  }
}

const handleRegister = async () => {
  try {
    registerLoading.value = true

    const response = await apiService.register(registerForm)

    if (response.success) {
      $q.notify({
        type: 'positive',
        message: 'ثبت نام موفقیت‌آمیز بود. لطفاً وارد شوید.',
      })
      showRegister.value = false
      // Reset form
      Object.assign(registerForm, {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreeTerms: false,
      })
    } else {
      $q.notify({
        type: 'negative',
        message: response.message || 'خطا در ثبت نام',
      })
    }
  } catch (error) {
    console.error('Register error:', error)
    $q.notify({
      type: 'negative',
      message: 'خطا در اتصال به سرور',
    })
  } finally {
    registerLoading.value = false
  }
}

const socialLogin = async (provider) => {
  try {
    $q.notify({
      type: 'info',
      message: `ورود از طریق ${provider} در حال توسعه است`,
    })
  } catch (error) {
    console.error('Social login error:', error)
  }
}

// Check if user is already logged in
onMounted(() => {
  const token = localStorage.getItem('token')
  if (token) {
    router.push('/dashboard')
  }
})
</script>

<style lang="scss" scoped>
.login-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.login-container {
  width: 100%;
  max-width: 400px;
  padding: 2rem;
}

.login-card {
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.login-header {
  padding: 2rem 0;
}

.demo-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 12px;
}

// Responsive design
@media (max-width: 600px) {
  .login-container {
    padding: 1rem;
  }

  .login-card {
    margin: 1rem;
  }
}
</style>
