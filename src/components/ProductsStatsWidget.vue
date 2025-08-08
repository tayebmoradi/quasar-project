<template>
  <q-card class="products-stats-widget">
    <q-card-section>
      <div class="row items-center justify-between q-mb-md">
        <div class="text-h6">آمار محصولات</div>
        <q-btn
          color="primary"
          icon="inventory"
          label="مدیریت محصولات"
          size="sm"
          @click="$router.push('/products')"
        />
      </div>

      <!-- Quick Stats -->
      <div class="row q-gutter-sm q-mb-md">
        <div class="col-6">
          <div class="text-center">
            <div class="text-h6 text-positive">{{ totalProducts }}</div>
            <div class="text-caption text-grey-6">کل محصولات</div>
          </div>
        </div>
        <div class="col-6">
          <div class="text-center">
            <div class="text-h6 text-negative">{{ outOfStock }}</div>
            <div class="text-caption text-grey-6">ناموجود</div>
          </div>
        </div>
      </div>

      <!-- Recent Products -->
      <div class="recent-products">
        <div class="text-subtitle2 q-mb-sm">آخرین محصولات</div>
        <div v-for="product in recentProducts" :key="product.id" class="product-item q-mb-sm">
          <div class="row items-center justify-between">
            <div class="row items-center">
              <q-avatar size="32px" class="q-mr-sm">
                <q-img :src="product.image" />
              </q-avatar>
              <div>
                <div class="text-weight-medium">{{ product.name }}</div>
                <div class="text-caption text-grey-6">{{ formatPrice(product.price) }}</div>
              </div>
            </div>
            <div class="row items-center">
              <q-chip
                :color="product.status === 'موجود' ? 'positive' : 'negative'"
                text-color="white"
                size="sm"
              >
                {{ product.status }}
              </q-chip>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="text-center q-mt-md">
        <q-btn
          flat
          color="primary"
          label="مشاهده همه محصولات"
          icon="expand_more"
          @click="$router.push('/products')"
        />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { ref, computed } from 'vue'

// Sample products data (in a real app, this would come from a store or API)
const products = ref([
  {
    id: 1,
    name: 'لپ‌تاپ Dell XPS 13',
    price: 45000000,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100',
  },
  {
    id: 2,
    name: 'گوشی iPhone 15 Pro',
    price: 85000000,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=100',
  },
  {
    id: 3,
    name: 'ساعت Apple Watch',
    price: 25000000,
    status: 'ناموجود',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100',
  },
  {
    id: 4,
    name: 'هدفون Sony WH-1000XM4',
    price: 12000000,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100',
  },
  {
    id: 5,
    name: 'تبلت iPad Pro',
    price: 65000000,
    status: 'موجود',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=100',
  },
])

// Computed properties
const totalProducts = computed(() => products.value.length)

const outOfStock = computed(() => {
  return products.value.filter((p) => p.status === 'ناموجود').length
})

const recentProducts = computed(() => {
  return products.value.slice(0, 3) // Show last 3 products
})

const formatPrice = (price) => {
  return new Intl.NumberFormat('fa-IR').format(price) + ' تومان'
}
</script>

<style lang="scss" scoped>
.products-stats-widget {
  height: 400px;
}

.recent-products {
  max-height: 200px;
  overflow-y: auto;
}

.product-item {
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
}

.recent-products::-webkit-scrollbar {
  width: 4px;
}

.recent-products::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 2px;
}

.recent-products::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 2px;
}

.recent-products::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
