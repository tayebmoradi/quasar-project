<template>
  <q-page class="products-page q-pa-md">
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h4 class="text-h4 q-mb-xs">مدیریت محصولات</h4>
        <p class="text-grey-6 q-ma-none">افزودن، ویرایش و حذف محصولات</p>
      </div>
      <q-btn color="primary" icon="add" label="افزودن محصول جدید" @click="openAddDialog()" />
    </div>

    <!-- Product Statistics -->
    <div class="row q-gutter-md q-mb-lg">
      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-blue text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کل محصولات</div>
                <div class="text-h4 q-mt-sm">{{ products.length }}</div>
              </div>
              <q-icon name="inventory" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-green text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">موجود</div>
                <div class="text-h4 q-mt-sm">{{ availableProducts }}</div>
              </div>
              <q-icon name="check_circle" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-orange text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">ناموجود</div>
                <div class="text-h4 q-mt-sm">{{ unavailableProducts }}</div>
              </div>
              <q-icon name="cancel" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-purple text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">دسته‌بندی‌ها</div>
                <div class="text-h4 q-mt-sm">{{ categories.length }}</div>
              </div>
              <q-icon name="category" size="3rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Search and Filters -->
    <q-card class="q-mb-md">
      <q-card-section>
        <div class="row q-gutter-md items-center">
          <div class="col-12 col-md-4">
            <q-input v-model="searchText" placeholder="جستجو در محصولات..." outlined dense>
              <template v-slot:prepend>
                <q-icon name="search" />
              </template>
            </q-input>
          </div>
          <div class="col-12 col-md-3">
            <q-select
              v-model="selectedCategory"
              :options="categoryOptions"
              label="دسته‌بندی"
              outlined
              dense
              clearable
            />
          </div>
          <div class="col-12 col-md-3">
            <q-select
              v-model="selectedStatus"
              :options="statusOptions"
              label="وضعیت"
              outlined
              dense
              clearable
            />
          </div>
          <div class="col-12 col-md-2">
            <q-btn color="secondary" icon="filter_list" label="فیلتر" @click="applyFilters" />
          </div>
        </div>
      </q-card-section>
    </q-card>

    <!-- Products Grid -->
    <div class="row q-gutter-md">
      <div
        v-for="product in filteredProducts"
        :key="product.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <q-card class="product-card">
          <q-img :src="product.image" height="200px" class="product-image">
            <div class="absolute-top text-right q-pa-sm">
              <q-chip
                :color="product.status === 'موجود' ? 'positive' : 'negative'"
                text-color="white"
                size="sm"
              >
                {{ product.status }}
              </q-chip>
            </div>
          </q-img>

          <q-card-section>
            <div class="text-h6 q-mb-xs">{{ product.name }}</div>
            <div class="text-caption text-grey-6 q-mb-sm">{{ product.category }}</div>
            <div class="text-h6 text-primary q-mb-sm">{{ formatPrice(product.price) }}</div>
            <div class="text-caption q-mb-sm">موجودی: {{ product.stock }} عدد</div>
            <p class="text-caption text-grey-6">{{ product.description }}</p>
          </q-card-section>

          <q-card-actions align="right">
            <q-btn flat round icon="edit" color="primary" @click="openEditDialog(product)">
              <q-tooltip>ویرایش</q-tooltip>
            </q-btn>
            <q-btn flat round icon="delete" color="negative" @click="confirmDelete(product)">
              <q-tooltip>حذف</q-tooltip>
            </q-btn>
            <q-btn flat round icon="visibility" color="info" @click="viewProduct(product)">
              <q-tooltip>مشاهده</q-tooltip>
            </q-btn>
          </q-card-actions>
        </q-card>
      </div>
    </div>

    <!-- Add/Edit Product Dialog -->
    <q-dialog v-model="showDialog" persistent>
      <q-card style="min-width: 600px">
        <q-card-section class="row items-center">
          <div class="text-h6">{{ isEditing ? 'ویرایش محصول' : 'افزودن محصول جدید' }}</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section>
          <q-form @submit="saveProduct" class="q-gutter-md">
            <div class="row q-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  v-model="productForm.name"
                  label="نام محصول"
                  outlined
                  :rules="[(val) => !!val || 'نام محصول الزامی است']"
                />
              </div>
              <div class="col-12 col-md-6">
                <q-select
                  v-model="productForm.category"
                  :options="categoryOptions"
                  label="دسته‌بندی"
                  outlined
                  :rules="[(val) => !!val || 'دسته‌بندی الزامی است']"
                />
              </div>
            </div>

            <div class="row q-gutter-md">
              <div class="col-12 col-md-6">
                <q-input
                  v-model.number="productForm.price"
                  label="قیمت (تومان)"
                  type="number"
                  outlined
                  :rules="[(val) => val > 0 || 'قیمت باید بیشتر از صفر باشد']"
                />
              </div>
              <div class="col-12 col-md-6">
                <q-input
                  v-model.number="productForm.stock"
                  label="موجودی"
                  type="number"
                  outlined
                  :rules="[(val) => val >= 0 || 'موجودی نمی‌تواند منفی باشد']"
                />
              </div>
            </div>

            <div class="row q-gutter-md">
              <div class="col-12 col-md-6">
                <q-select
                  v-model="productForm.status"
                  :options="statusOptions"
                  label="وضعیت"
                  outlined
                />
              </div>
              <div class="col-12 col-md-6">
                <div class="text-caption q-mb-sm">تصویر محصول</div>
                <ImageUploader v-model="productForm.image" />
              </div>
            </div>

            <q-input
              v-model="productForm.description"
              label="توضیحات"
              type="textarea"
              outlined
              rows="3"
            />

            <div class="row justify-end q-gutter-sm">
              <q-btn label="انصراف" color="grey" v-close-popup />
              <q-btn :label="isEditing ? 'بروزرسانی' : 'افزودن'" type="submit" color="primary" />
            </div>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Product View Dialog -->
    <q-dialog v-model="showViewDialog">
      <q-card style="min-width: 500px">
        <q-card-section class="row items-center">
          <div class="text-h6">جزئیات محصول</div>
          <q-space />
          <q-btn icon="close" flat round dense v-close-popup />
        </q-card-section>

        <q-card-section v-if="selectedProduct">
          <div class="row q-gutter-md">
            <div class="col-12 col-md-6">
              <q-img :src="selectedProduct.image" height="200px" class="rounded-borders" />
            </div>
            <div class="col-12 col-md-6">
              <div class="text-h6 q-mb-sm">{{ selectedProduct.name }}</div>
              <div class="text-caption text-grey-6 q-mb-sm">{{ selectedProduct.category }}</div>
              <div class="text-h6 text-primary q-mb-sm">
                {{ formatPrice(selectedProduct.price) }}
              </div>
              <div class="text-caption q-mb-sm">موجودی: {{ selectedProduct.stock }} عدد</div>
              <q-chip
                :color="selectedProduct.status === 'موجود' ? 'positive' : 'negative'"
                text-color="white"
                size="sm"
                class="q-mb-sm"
              >
                {{ selectedProduct.status }}
              </q-chip>
              <p class="text-caption">{{ selectedProduct.description }}</p>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import ImageUploader from 'components/ImageUploader.vue'
import apiService from 'services/api.js'

const $q = useQuasar()

// Reactive data
const searchText = ref('')
const selectedCategory = ref(null)
const selectedStatus = ref(null)
const showDialog = ref(false)
const showViewDialog = ref(false)
const isEditing = ref(false)
const selectedProduct = ref(null)

const productForm = ref({
  name: '',
  category: '',
  price: 0,
  stock: 0,
  status: 'موجود',
  image: '',
  description: '',
})

// Sample data
const products = ref([
  {
    id: 1,
    name: 'لپ‌تاپ Dell XPS 13',
    category: 'الکترونیک',
    price: 45000000,
    stock: 15,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
    description: 'لپ‌تاپ فوق‌العاده سبک و قدرتمند با صفحه نمایش 13 اینچی',
  },
  {
    id: 2,
    name: 'گوشی iPhone 15 Pro',
    category: 'موبایل',
    price: 85000000,
    stock: 8,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
    description: 'گوشی هوشمند اپل با دوربین پیشرفته و پردازنده قدرتمند',
  },
  {
    id: 3,
    name: 'ساعت Apple Watch',
    category: 'پوشیدنی',
    price: 25000000,
    stock: 0,
    status: 'ناموجود',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    description: 'ساعت هوشمند با قابلیت‌های پیشرفته سلامت و تناسب اندام',
  },
  {
    id: 4,
    name: 'هدفون Sony WH-1000XM4',
    category: 'صوتی',
    price: 12000000,
    stock: 25,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
    description: 'هدفون بی‌سیم با نویز کنسلینگ پیشرفته و کیفیت صدای عالی',
  },
  {
    id: 5,
    name: 'تبلت iPad Pro',
    category: 'الکترونیک',
    price: 65000000,
    stock: 12,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
    description: 'تبلت حرفه‌ای با صفحه نمایش Liquid Retina و پردازنده M2',
  },
  {
    id: 6,
    name: 'دوربین Canon EOS R5',
    category: 'عکاسی',
    price: 180000000,
    stock: 3,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
    description: 'دوربین حرفه‌ای با رزولوشن 45 مگاپیکسل و فیلمبرداری 8K',
  },
])

const categories = ref([
  'الکترونیک',
  'موبایل',
  'پوشیدنی',
  'صوتی',
  'عکاسی',
  'کامپیوتر',
  'لوازم خانگی',
])

// Computed properties
const categoryOptions = computed(() => {
  return categories.value.map((cat) => ({ label: cat, value: cat }))
})

const statusOptions = computed(() => [
  { label: 'موجود', value: 'موجود' },
  { label: 'ناموجود', value: 'ناموجود' },
])

const availableProducts = computed(() => {
  return products.value.filter((p) => p.status === 'موجود').length
})

const unavailableProducts = computed(() => {
  return products.value.filter((p) => p.status === 'ناموجود').length
})

const filteredProducts = computed(() => {
  let filtered = products.value

  if (searchText.value) {
    const search = searchText.value.toLowerCase()
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search),
    )
  }

  if (selectedCategory.value) {
    filtered = filtered.filter((product) => product.category === selectedCategory.value)
  }

  if (selectedStatus.value) {
    filtered = filtered.filter((product) => product.status === selectedStatus.value)
  }

  return filtered
})

// Methods
const formatPrice = (price) => {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}

const openAddDialog = () => {
  isEditing.value = false
  productForm.value = {
    name: '',
    category: '',
    price: 0,
    stock: 0,
    status: 'موجود',
    image: '',
    description: '',
  }
  showDialog.value = true
}

const openEditDialog = (product) => {
  isEditing.value = true
  productForm.value = { ...product }
  showDialog.value = true
}

const saveProduct = async () => {
  try {
    if (isEditing.value) {
      // Update existing product
      const response = await apiService.updateProduct(productForm.value.id, productForm.value)
      if (response.success) {
        const index = products.value.findIndex((p) => p.id === productForm.value.id)
        if (index !== -1) {
          products.value[index] = { ...productForm.value }
        }
        $q.notify({
          type: 'positive',
          message: 'محصول با موفقیت بروزرسانی شد',
        })
      }
    } else {
      // Add new product
      const response = await apiService.createProduct(productForm.value)
      if (response.success) {
        products.value.push(response.data)
        $q.notify({
          type: 'positive',
          message: 'محصول جدید با موفقیت اضافه شد',
        })
      }
    }
    showDialog.value = false
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در ذخیره محصول: ' + error.message,
    })
  }
}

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
        const index = products.value.findIndex((p) => p.id === product.id)
        if (index !== -1) {
          products.value.splice(index, 1)
        }
        $q.notify({
          type: 'positive',
          message: 'محصول با موفقیت حذف شد',
        })
      }
    }
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در حذف محصول: ' + error.message,
    })
  }
}

const viewProduct = (product) => {
  selectedProduct.value = product
  showViewDialog.value = true
}

const applyFilters = async () => {
  try {
    // Simulate filter processing
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Filters are applied automatically through computed property
    $q.notify({
      type: 'info',
      message: 'فیلترها اعمال شدند',
    })
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: 'خطا در اعمال فیلترها: ' + error.message,
    })
  }
}

onMounted(async () => {
  try {
    const response = await apiService.getProducts()
    if (response.success) {
      products.value = response.data
    }
  } catch (error) {
    console.error('Error loading products:', error)
    $q.notify({
      type: 'negative',
      message: 'خطا در بارگذاری محصولات: ' + error.message,
    })
  }
})
</script>

<style lang="scss" scoped>
.products-page {
  background: #f5f5f5;
  min-height: 100vh;
}

.stat-card {
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
}

.product-card {
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
}

.product-image {
  object-fit: cover;
}
</style>
