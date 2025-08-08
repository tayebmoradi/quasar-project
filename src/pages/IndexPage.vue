<template>
  <q-page class="dashboard-page">
    <!-- Header Section -->
    <div class="dashboard-header q-pa-md">
      <div class="row items-center justify-between">
        <div>
          <h4 class="text-h4 q-mb-xs">داشبورد</h4>
          <p class="text-grey-6 q-ma-none">
            خوش آمدید! اینجا خلاصه‌ای از فعالیت‌های شما را مشاهده می‌کنید.
          </p>
        </div>
        <div class="row items-center q-gutter-sm">
          <q-btn color="primary" icon="refresh" label="بروزرسانی" />
          <q-btn color="secondary" icon="settings" label="تنظیمات" />
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="row q-pa-md q-gutter-md">
      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-primary text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">کاربران کل</div>
                <div class="text-h4 q-mt-sm">1,234</div>
                <div class="text-caption q-mt-xs">
                  <q-icon name="trending_up" size="xs" />
                  +12% از ماه گذشته
                </div>
              </div>
              <q-icon name="people" size="4rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-secondary text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">فروش ماهانه</div>
                <div class="text-h4 q-mt-sm">$45,678</div>
                <div class="text-caption q-mt-xs">
                  <q-icon name="trending_up" size="xs" />
                  +8% از ماه گذشته
                </div>
              </div>
              <q-icon name="attach_money" size="4rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-accent text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">سفارشات جدید</div>
                <div class="text-h4 q-mt-sm">89</div>
                <div class="text-caption q-mt-xs">
                  <q-icon name="trending_down" size="xs" />
                  -3% از ماه گذشته
                </div>
              </div>
              <q-icon name="shopping_cart" size="4rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-sm-6 col-md-3">
        <q-card class="stat-card bg-positive text-white">
          <q-card-section>
            <div class="row items-center justify-between">
              <div>
                <div class="text-h6">رضایت مشتری</div>
                <div class="text-h4 q-mt-sm">98%</div>
                <div class="text-caption q-mt-xs">
                  <q-icon name="trending_up" size="xs" />
                  +2% از ماه گذشته
                </div>
              </div>
              <q-icon name="star" size="4rem" />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <!-- Charts and Tables Section -->
    <div class="row q-pa-md q-gutter-md">
      <!-- Chart Section -->
      <div class="col-12 col-lg-6">
        <q-card class="chart-card">
          <q-card-section>
            <div class="text-h6">فروش ماهانه</div>
            <div class="chart-container q-mt-md">
              <SalesChart />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <!-- Widgets Section -->
      <div class="col-12 col-lg-6">
        <div class="row q-gutter-md">
          <!-- Recent Activity -->
          <div class="col-12 col-md-6">
            <LoginLogsWidget />
          </div>

          <!-- Products Stats -->
          <div class="col-12 col-md-6">
            <ProductsStatsWidget />
          </div>

          <!-- Profile Stats -->
          <div class="col-12 col-md-6">
            <ProfileStatsWidget />
          </div>
        </div>
      </div>
    </div>

    <!-- Data Tables Section -->
    <div class="row q-pa-md q-gutter-md">
      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="text-h6">جدول محصولات پرفروش</div>
            <q-table
              :rows="topProducts"
              :columns="productColumns"
              row-key="id"
              :pagination="{ rowsPerPage: 5 }"
              class="q-mt-md"
            >
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-chip
                    :color="props.value === 'موجود' ? 'positive' : 'negative'"
                    text-color="white"
                    size="sm"
                  >
                    {{ props.value }}
                  </q-chip>
                </q-td>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import SalesChart from 'components/SalesChart.vue'
import LoginLogsWidget from 'components/LoginLogsWidget.vue'
import ProductsStatsWidget from 'components/ProductsStatsWidget.vue'
import ProfileStatsWidget from 'components/ProfileStatsWidget.vue'

// این متغیر دیگر استفاده نمی‌شود چون ویجت لاگ‌ها جایگزین شده است

// Product Table Data
const productColumns = [
  {
    name: 'name',
    required: true,
    label: 'نام محصول',
    align: 'left',
    field: 'name',
    sortable: true,
  },
  {
    name: 'category',
    label: 'دسته‌بندی',
    field: 'category',
    sortable: true,
  },
  {
    name: 'sales',
    label: 'فروش',
    field: 'sales',
    sortable: true,
  },
  {
    name: 'revenue',
    label: 'درآمد',
    field: 'revenue',
    sortable: true,
  },
  {
    name: 'status',
    label: 'وضعیت',
    field: 'status',
    sortable: true,
  },
]

const topProducts = ref([
  {
    id: 1,
    name: 'لپ‌تاپ Dell XPS 13',
    category: 'الکترونیک',
    sales: 156,
    revenue: '$234,000',
    status: 'موجود',
  },
  {
    id: 2,
    name: 'گوشی iPhone 15 Pro',
    category: 'موبایل',
    sales: 142,
    revenue: '$213,000',
    status: 'موجود',
  },
  {
    id: 3,
    name: 'ساعت Apple Watch',
    category: 'پوشیدنی',
    sales: 98,
    revenue: '$49,000',
    status: 'ناموجود',
  },
  {
    id: 4,
    name: 'هدفون Sony WH-1000XM4',
    category: 'صوتی',
    sales: 87,
    revenue: '$26,100',
    status: 'موجود',
  },
  {
    id: 5,
    name: 'تبلت iPad Pro',
    category: 'الکترونیک',
    sales: 76,
    revenue: '$76,000',
    status: 'موجود',
  },
])
</script>

<style lang="scss" scoped>
.dashboard-page {
  background: #f5f5f5;
  min-height: 100vh;
}

.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  margin-bottom: 1rem;
}

.stat-card {
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
}

.chart-card,
.activity-card {
  height: 400px;
}

.chart-container {
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-placeholder {
  text-align: center;
  color: #666;
}

.activity-card {
  .q-list {
    max-height: 320px;
    overflow-y: auto;
  }
}
</style>
