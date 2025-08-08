import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import apiService from '../services/api.js'

// Global auth state
const user = ref(null)
const token = ref(localStorage.getItem('token') || null)
const isAuthenticated = computed(() => !!token.value)

export function useAuth() {
  const router = useRouter()
  const $q = useQuasar()

  // Initialize auth state
  const initAuth = async () => {
    if (token.value) {
      try {
        const response = await apiService.verifyToken(token.value)
        if (response.success) {
          user.value = response.data.user
        } else {
          // Token is invalid, clear auth state
          logout()
        }
      } catch (error) {
        console.error('Token verification error:', error)
        logout()
      }
    }
  }

  // Login function
  const login = async (credentials) => {
    try {
      const response = await apiService.login(credentials)
      
      if (response.success) {
        user.value = response.data.user
        token.value = response.data.token
        
        // Store in localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user))
        localStorage.setItem('token', response.data.token)
        
        if (credentials.rememberMe) {
          localStorage.setItem('rememberMe', 'true')
        }

        $q.notify({
          type: 'positive',
          message: 'ورود موفقیت‌آمیز بود'
        })

        return { success: true }
      } else {
        $q.notify({
          type: 'negative',
          message: response.message || 'خطا در ورود'
        })
        return { success: false, message: response.message }
      }
    } catch (error) {
      console.error('Login error:', error)
      $q.notify({
        type: 'negative',
        message: 'خطا در اتصال به سرور'
      })
      return { success: false, message: 'خطا در اتصال به سرور' }
    }
  }

  // Register function
  const register = async (userData) => {
    try {
      const response = await apiService.register(userData)
      
      if (response.success) {
        $q.notify({
          type: 'positive',
          message: 'ثبت نام موفقیت‌آمیز بود. لطفاً وارد شوید.'
        })
        return { success: true }
      } else {
        $q.notify({
          type: 'negative',
          message: response.message || 'خطا در ثبت نام'
        })
        return { success: false, message: response.message }
      }
    } catch (error) {
      console.error('Register error:', error)
      $q.notify({
        type: 'negative',
        message: 'خطا در اتصال به سرور'
      })
      return { success: false, message: 'خطا در اتصال به سرور' }
    }
  }

  // Logout function
  const logout = async () => {
    try {
      if (token.value) {
        await apiService.logout()
      }
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear auth state
      user.value = null
      token.value = null
      
      // Clear localStorage
      localStorage.removeItem('user')
      localStorage.removeItem('token')
      localStorage.removeItem('rememberMe')
      
      $q.notify({
        type: 'info',
        message: 'خروج موفقیت‌آمیز بود'
      })
      
      // Redirect to login
      router.push('/login')
    }
  }

  // Forgot password function
  const forgotPassword = async (email) => {
    try {
      const response = await apiService.forgotPassword(email)
      
      if (response.success) {
        $q.notify({
          type: 'positive',
          message: 'لینک بازیابی رمز عبور به ایمیل شما ارسال شد'
        })
        return { success: true }
      } else {
        $q.notify({
          type: 'negative',
          message: response.message || 'خطا در ارسال ایمیل'
        })
        return { success: false, message: response.message }
      }
    } catch (error) {
      console.error('Forgot password error:', error)
      $q.notify({
        type: 'negative',
        message: 'خطا در اتصال به سرور'
      })
      return { success: false, message: 'خطا در اتصال به سرور' }
    }
  }

  // Check if user has specific role
  const hasRole = (role) => {
    return user.value && user.value.role === role
  }

  // Check if user has any of the specified roles
  const hasAnyRole = (roles) => {
    return user.value && roles.includes(user.value.role)
  }

  // Require authentication guard
  const requireAuth = () => {
    if (!isAuthenticated.value) {
      router.push('/login')
      return false
    }
    return true
  }

  // Require specific role guard
  const requireRole = (role) => {
    if (!requireAuth()) return false
    
    if (!hasRole(role)) {
      $q.notify({
        type: 'negative',
        message: 'شما دسترسی لازم برای این بخش را ندارید'
      })
      router.push('/')
      return false
    }
    return true
  }

  return {
    // State
    user: computed(() => user.value),
    token: computed(() => token.value),
    isAuthenticated,
    
    // Methods
    initAuth,
    login,
    register,
    logout,
    forgotPassword,
    hasRole,
    hasAnyRole,
    requireAuth,
    requireRole
  }
} 