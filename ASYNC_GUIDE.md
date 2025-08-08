# راهنمای استفاده از Async/Await در پروژه

## 📚 مقدمه

این پروژه از **Async/Await** برای مدیریت عملیات‌های غیرهمزمان استفاده می‌کند. این روش مدرن و خوانا برای کار با Promise ها است.

## 🔧 نحوه استفاده

### 1. تعریف تابع Async

```javascript
const saveProduct = async () => {
  try {
    // عملیات غیرهمزمان
    const response = await apiService.createProduct(productData)

    if (response.success) {
      // عملیات موفق
      showSuccessMessage()
    }
  } catch (error) {
    // مدیریت خطا
    showErrorMessage(error.message)
  }
}
```

### 2. استفاده در onMounted

```javascript
onMounted(async () => {
  try {
    const response = await apiService.getProducts()
    if (response.success) {
      products.value = response.data
    }
  } catch (error) {
    console.error('Error loading products:', error)
  }
})
```

### 3. مدیریت Dialog ها

```javascript
const confirmDelete = async (product) => {
  try {
    const result = await $q.dialog({
      title: 'تأیید حذف',
      message: `آیا از حذف محصول "${product.name}" اطمینان دارید؟`,
      cancel: true,
      persistent: true,
    })

    if (result) {
      const response = await apiService.deleteProduct(product.id)
      if (response.success) {
        // حذف موفق
      }
    }
  } catch (error) {
    // مدیریت خطا
  }
}
```

## 🏗️ ساختار سرویس API

### کلاس ApiService

```javascript
class ApiService {
  // شبیه‌سازی تأخیر شبکه
  async delay(ms = 1000) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  // متد عمومی درخواست
  async request(endpoint, options = {}) {
    try {
      await this.delay()

      // شبیه‌سازی خطاهای تصادفی
      if (Math.random() < 0.05) {
        throw new Error('Network error')
      }

      return {
        success: true,
        data: options.mockData || {},
        message: 'Success',
      }
    } catch (error) {
      throw new Error(`API Error: ${error.message}`)
    }
  }

  // متدهای خاص
  async getProducts() {
    return await this.request('/products', { mockData: productsData })
  }

  async createProduct(productData) {
    return await this.request('/products', {
      method: 'POST',
      mockData: { ...productData, id: Date.now() },
    })
  }
}
```

## 📁 فایل‌های مرتبط

### سرویس‌ها

- `src/services/api.js` - سرویس اصلی API

### کامپوننت‌ها

- `src/components/LoadingSpinner.vue` - نمایش وضعیت بارگذاری
- `src/components/ErrorHandler.vue` - مدیریت خطاها

### صفحات

- `src/pages/ProductsPage.vue` - مدیریت محصولات با Async/Await
- `src/pages/LogsPage.vue` - نمایش لاگ‌ها
- `src/pages/UsersPage.vue` - مدیریت کاربران

## 🎯 مزایای استفاده از Async/Await

### 1. خوانایی بهتر

```javascript
// قبل (Promise chains)
apiService
  .getProducts()
  .then((response) => {
    if (response.success) {
      return apiService.updateProduct(id, data)
    }
  })
  .then((result) => {
    // پردازش نتیجه
  })
  .catch((error) => {
    // مدیریت خطا
  })

// بعد (Async/Await)
try {
  const response = await apiService.getProducts()
  if (response.success) {
    const result = await apiService.updateProduct(id, data)
    // پردازش نتیجه
  }
} catch (error) {
  // مدیریت خطا
}
```

### 2. مدیریت خطای بهتر

```javascript
const saveProduct = async () => {
  try {
    const response = await apiService.createProduct(productData)
    if (response.success) {
      showSuccessMessage()
    }
  } catch (error) {
    // خطا به صورت خودکار به اینجا می‌آید
    showErrorMessage(error.message)
  }
}
```

### 3. اجرای موازی

```javascript
const loadDashboardData = async () => {
  try {
    // اجرای همزمان چندین درخواست
    const [products, users, logs] = await Promise.all([
      apiService.getProducts(),
      apiService.getUsers(),
      apiService.getLogs(),
    ])

    // پردازش نتایج
  } catch (error) {
    // مدیریت خطا
  }
}
```

## 🚀 بهترین شیوه‌ها

### 1. همیشه از Try-Catch استفاده کنید

```javascript
const asyncFunction = async () => {
  try {
    const result = await apiCall()
    return result
  } catch (error) {
    console.error('Error:', error)
    throw error // یا مدیریت خطا
  }
}
```

### 2. نمایش وضعیت بارگذاری

```javascript
const loading = ref(false)

const loadData = async () => {
  loading.value = true
  try {
    const data = await apiService.getData()
    // پردازش داده
  } catch (error) {
    // مدیریت خطا
  } finally {
    loading.value = false
  }
}
```

### 3. استفاده از Promise.all برای عملیات موازی

```javascript
const loadMultipleData = async () => {
  try {
    const [data1, data2, data3] = await Promise.all([
      apiService.getData1(),
      apiService.getData2(),
      apiService.getData3(),
    ])
    // پردازش همه داده‌ها
  } catch (error) {
    // مدیریت خطا
  }
}
```

## 🔄 تبدیل به API واقعی

برای استفاده از API واقعی، کافی است متدهای `apiService` را تغییر دهید:

```javascript
// قبل (Mock)
async getProducts() {
  return await this.request('/products', { mockData: productsData })
}

// بعد (Real API)
async getProducts() {
  const response = await fetch(`${this.baseURL}/products`)
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  return await response.json()
}
```

## 📝 خلاصه

- ✅ از **async/await** برای عملیات‌های غیرهمزمان استفاده کنید
- ✅ همیشه از **try-catch** برای مدیریت خطا استفاده کنید
- ✅ وضعیت **بارگذاری** را نمایش دهید
- ✅ از **Promise.all** برای عملیات موازی استفاده کنید
- ✅ خطاها را به صورت **دوستانه** نمایش دهید

این روش‌ها باعث می‌شوند کد شما خوانا، قابل نگهداری و کاربرپسند باشد.
