// Mock API Service for demonstration
class ApiService {
  constructor() {
    this.baseURL = 'https://api.example.com'
    this.delay = 1000 // Simulate network delay
  }

  // Simulate network delay
  async delay(ms = this.delay) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  // Generic request method
  async request(endpoint, options = {}) {
    try {
      await this.delay()
      
      // Simulate random errors (5% chance)
      if (Math.random() < 0.05) {
        throw new Error('Network error')
      }

      return {
        success: true,
        data: options.mockData || {},
        message: 'Success'
      }
    } catch (error) {
      throw new Error(`API Error: ${error.message}`)
    }
  }

  // Products API
  async getProducts() {
    const mockData = [
      {
        id: 1,
        name: 'لپ‌تاپ Dell XPS 13',
        category: 'الکترونیک',
        price: 45000000,
        stock: 15,
        status: 'موجود',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
        description: 'لپ‌تاپ فوق‌العاده سبک و قدرتمند با صفحه نمایش 13 اینچی'
      },
      {
        id: 2,
        name: 'گوشی iPhone 15 Pro',
        category: 'موبایل',
        price: 85000000,
        stock: 8,
        status: 'موجود',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
        description: 'گوشی هوشمند اپل با دوربین پیشرفته و پردازنده قدرتمند'
      },
      {
        id: 3,
        name: 'ساعت Apple Watch',
        category: 'پوشیدنی',
        price: 25000000,
        stock: 0,
        status: 'ناموجود',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
        description: 'ساعت هوشمند با قابلیت‌های پیشرفته سلامت و تناسب اندام'
      }
    ]

    return await this.request('/products', { mockData })
  }

  async createProduct(productData) {
    const mockData = {
      ...productData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    }

    return await this.request('/products', { 
      method: 'POST',
      mockData 
    })
  }

  async updateProduct(id, productData) {
    const mockData = {
      ...productData,
      id,
      updatedAt: new Date().toISOString()
    }

    return await this.request(`/products/${id}`, { 
      method: 'PUT',
      mockData 
    })
  }

  async deleteProduct(id) {
    return await this.request(`/products/${id}`, { 
      method: 'DELETE',
      mockData: { success: true }
    })
  }

  // Users API
  async getUsers() {
    const mockData = [
      {
        id: 1,
        name: 'علی احمدی',
        email: 'ali.ahmadi@example.com',
        role: 'مدیر',
        status: 'فعال',
        lastLogin: '2024-01-15 14:30',
        avatar: 'https://cdn.quasar.dev/img/boy-avatar.png'
      },
      {
        id: 2,
        name: 'فاطمه محمدی',
        email: 'fateme.mohammadi@example.com',
        role: 'کاربر',
        status: 'فعال',
        lastLogin: '2024-01-15 12:15',
        avatar: 'https://cdn.quasar.dev/img/avatar.png'
      }
    ]

    return await this.request('/users', { mockData })
  }

  // Logs API
  async getLogs(filters = {}) {
    const mockData = [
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
        userAgent: 'Chrome 120.0.0.0'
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
        userAgent: 'Firefox 121.0'
      }
    ]

    // Apply filters
    let filteredData = mockData
    if (filters.user) {
      filteredData = filteredData.filter(log => log.userName === filters.user)
    }
    if (filters.action) {
      filteredData = filteredData.filter(log => log.action === filters.action)
    }

    return await this.request('/logs', { 
      mockData: filteredData,
      params: filters 
    })
  }

  // Dashboard Stats API
  async getDashboardStats() {
    const mockData = {
      totalUsers: 1234,
      totalProducts: 89,
      totalSales: 45678,
      customerSatisfaction: 98,
      todayLogins: 45,
      todayLogouts: 23,
      activeUsers: 22,
      totalLogs: 156
    }

    return await this.request('/dashboard/stats', { mockData })
  }

  // File Upload API
  async uploadImage(file) {
    try {
      await this.delay(2000) // Simulate upload time
      
      // Simulate random upload errors (10% chance)
      if (Math.random() < 0.1) {
        throw new Error('Upload failed')
      }

      return {
        success: true,
        data: {
          url: URL.createObjectURL(file),
          filename: file.name,
          size: file.size
        },
        message: 'Image uploaded successfully'
      }
    } catch (error) {
      throw new Error(`Upload Error: ${error.message}`)
    }
  }

  // Profile API
  async getUserProfile() {
    const mockData = {
      fullName: 'علی احمدی',
      role: 'مدیر سیستم',
      status: 'فعال',
      avatar: 'https://cdn.quasar.dev/img/boy-avatar.png',
      lastLogin: '2024-01-15 14:30',
      joinDate: '2023-03-15',
      firstName: 'علی',
      lastName: 'احمدی',
      email: 'ali.ahmadi@example.com',
      phone: '(0912) 345 - 6789',
      bio: 'مدیر سیستم با 5 سال تجربه در زمینه مدیریت پروژه‌های نرم‌افزاری',
      language: 'فارسی',
      timezone: 'Asia/Tehran'
    }

    return await this.request('/user/profile', { mockData })
  }

  async updateProfile(profileData) {
    const mockData = {
      ...profileData,
      updatedAt: new Date().toISOString()
    }

    return await this.request('/user/profile', { 
      method: 'PUT',
      mockData 
    })
  }

  async getUserStats() {
    const mockData = {
      totalLogins: 156,
      totalActions: 89,
      lastWeekLogins: 12,
      lastMonthLogins: 45
    }

    return await this.request('/user/stats', { mockData })
  }

  async getUserActivities() {
    const mockData = [
      {
        id: 1,
        title: 'ورود به سیستم',
        description: 'ورود موفق به حساب کاربری',
        details: 'IP: 192.168.1.100 - مرورگر: Chrome 120.0.0.0',
        time: '2 دقیقه پیش',
        icon: 'login',
        color: 'positive'
      },
      {
        id: 2,
        title: 'ویرایش محصول',
        description: 'محصول "لپ‌تاپ Dell XPS 13" ویرایش شد',
        details: 'قیمت و موجودی بروزرسانی شد',
        time: '15 دقیقه پیش',
        icon: 'edit',
        color: 'primary'
      },
      {
        id: 3,
        title: 'افزودن کاربر جدید',
        description: 'کاربر "فاطمه محمدی" به سیستم اضافه شد',
        details: 'نقش: کاربر عادی - ایمیل: fateme@example.com',
        time: '1 ساعت پیش',
        icon: 'person_add',
        color: 'secondary'
      }
    ]

    return await this.request('/user/activities', { mockData })
  }

  // eslint-disable-next-line no-unused-vars
  async changePassword(passwordData) {
    const mockData = {
      success: true,
      message: 'Password changed successfully'
    }

    return await this.request('/user/change-password', { 
      method: 'POST',
      mockData 
    })
  }

  async toggleTwoFactor(enabled) {
    const mockData = {
      success: true,
      message: `Two-factor authentication ${enabled ? 'enabled' : 'disabled'}`
    }

    return await this.request('/user/two-factor', { 
      method: 'POST',
      mockData 
    })
  }

  async logoutSession(sessionId) {
    const mockData = {
      success: true,
      message: 'Session logged out successfully'
    }

    return await this.request(`/user/sessions/${sessionId}`, { 
      method: 'DELETE',
      mockData 
    })
  }

  async updatePreferences(preferences) {
    const mockData = {
      ...preferences,
      updatedAt: new Date().toISOString()
    }

    return await this.request('/user/preferences', { 
      method: 'PUT',
      mockData 
    })
  }

  async updateAvatar(avatarData) {
    const mockData = {
      success: true,
      avatar: avatarData,
      message: 'Avatar updated successfully'
    }

    return await this.request('/user/avatar', { 
      method: 'PUT',
      mockData 
    })
  }

  // Authentication API
  async login(credentials) {
    try {
      await this.delay(1500) // Simulate login delay
      
      // Mock authentication
      if (credentials.username === 'admin' && credentials.password === '123456') {
        const mockData = {
          success: true,
          data: {
            user: {
              id: 1,
              username: 'admin',
              fullName: 'علی احمدی',
              email: 'admin@example.com',
              role: 'مدیر سیستم',
              avatar: 'https://cdn.quasar.dev/img/boy-avatar.png'
            },
            token: 'mock-jwt-token-' + Date.now()
          },
          message: 'Login successful'
        }
        return mockData
      } else {
        throw new Error('نام کاربری یا رمز عبور اشتباه است')
      }
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  async register(userData) {
    try {
      await this.delay(2000) // Simulate registration delay
      
      // Mock registration
      const mockData = {
        success: true,
        data: {
          user: {
            id: Date.now(),
            username: userData.email,
            fullName: `${userData.firstName} ${userData.lastName}`,
            email: userData.email,
            role: 'کاربر',
            avatar: 'https://cdn.quasar.dev/img/avatar.png'
          }
        },
        message: 'Registration successful'
      }
      return mockData
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  // eslint-disable-next-line no-unused-vars
  async forgotPassword(email) {
    try {
      await this.delay(1000) // Simulate email sending delay
      
      // Mock password reset
      const mockData = {
        success: true,
        message: 'Password reset email sent successfully'
      }
      return mockData
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  // eslint-disable-next-line no-unused-vars
  async resetPassword(token, newPassword) {
    try {
      await this.delay(1000)
      
      const mockData = {
        success: true,
        message: 'Password reset successful'
      }
      return mockData
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  async logout() {
    try {
      await this.delay(500)
      
      const mockData = {
        success: true,
        message: 'Logout successful'
      }
      return mockData
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }

  async verifyToken(token) {
    try {
      await this.delay(500)
      
      // Mock token verification
      if (token && token.startsWith('mock-jwt-token-')) {
        const mockData = {
          success: true,
          data: {
            user: {
              id: 1,
              username: 'admin',
              fullName: 'علی احمدی',
              email: 'admin@example.com',
              role: 'مدیر سیستم',
              avatar: 'https://cdn.quasar.dev/img/boy-avatar.png'
            }
          }
        }
        return mockData
      } else {
        throw new Error('Invalid token')
      }
    } catch (error) {
      return {
        success: false,
        message: error.message
      }
    }
  }
}

// Create singleton instance
const apiService = new ApiService()

export default apiService 