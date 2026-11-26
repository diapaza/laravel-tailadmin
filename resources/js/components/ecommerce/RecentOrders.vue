<template>
  <BaseCard :title="title">
    <template #header>
      <div class="flex items-center gap-3">
        <BaseButton
          :variant="showFilters || activeFilterCount > 0 ? 'primary' : 'outline'"
          size="sm"
          @click="showFilters = !showFilters"
        >
          <svg
            class="stroke-current"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.29004 5.90393H17.7067"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M17.7075 14.0961H2.29085"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12.0826 3.33331C13.5024 3.33331 14.6534 4.48431 14.6534 5.90414C14.6534 7.32398 13.5024 8.47498 12.0826 8.47498C10.6627 8.47498 9.51172 7.32398 9.51172 5.90415C9.51172 4.48432 10.6627 3.33331 12.0826 3.33331Z"
              stroke-width="1.5"
            />
            <path
              d="M7.91745 11.525C6.49762 11.525 5.34662 12.676 5.34662 14.0959C5.34661 15.5157 6.49762 16.6667 7.91745 16.6667C9.33728 16.6667 10.4883 15.5157 10.4883 14.0959C10.4883 12.676 9.33728 11.525 7.91745 11.525Z"
              stroke-width="1.5"
            />
          </svg>
          Filter
          <span
            v-if="activeFilterCount > 0"
            class="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 text-xs font-semibold"
          >
            {{ activeFilterCount }}
          </span>
        </BaseButton>

        <BaseButton variant="outline" size="sm" @click="handleSeeAll">
          {{ showAll && activeFilterCount === 0 ? 'Show less' : `See all (${products.length})` }}
        </BaseButton>
      </div>
    </template>

    <div
      v-if="showFilters"
      class="mb-4 grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-white/[0.02] sm:grid-cols-2 lg:grid-cols-4"
    >
      <div>
        <BaseLabel label-for="recent-orders-search" label="Search" />
        <BaseInput
          id="recent-orders-search"
          v-model="searchQuery"
          type="text"
          placeholder="Product or category..."
        />
      </div>

      <div>
        <BaseLabel label-for="recent-orders-category" label="Category" />
        <BaseSelect
          id="recent-orders-category"
          v-model="selectedCategory"
          :options="categoryOptions"
        />
      </div>

      <div>
        <BaseLabel label-for="recent-orders-status" label="Status" />
        <BaseSelect id="recent-orders-status" v-model="selectedStatus" :options="statusOptions" />
      </div>

      <div class="flex items-end">
        <BaseButton
          variant="outline"
          size="sm"
          class="h-11 w-full"
          :disabled="activeFilterCount === 0"
          @click="resetFilters"
        >
          Clear filters
        </BaseButton>
      </div>
    </div>

    <BaseDataTable :columns="columns" :data="displayedProducts" :page-size="tablePageSize" />
  </BaseCard>
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseDataTable from '@/components/base/BaseDataTable.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import { recentProducts } from '@/data/products'
import type { Product } from '@/types'

const props = withDefaults(
  defineProps<{
    title?: string
    initialLimit?: number
  }>(),
  {
    title: 'Recent Orders',
    initialLimit: 5,
  },
)

const products = ref<Product[]>(recentProducts)
const showFilters = ref(false)
const showAll = ref(false)
const searchQuery = ref('')
const selectedCategory = ref('all')
const selectedStatus = ref('all')

const categoryOptions = computed(() => {
  const unique = Array.from(new Set(products.value.map((p) => p.category)))
  return [
    { value: 'all', label: 'All categories' },
    ...unique.map((cat) => ({ value: cat, label: cat })),
  ]
})

const statusOptions = [
  { value: 'all', label: 'All statuses' },
  { value: 'Delivered', label: 'Delivered' },
  { value: 'Pending', label: 'Pending' },
  { value: 'Canceled', label: 'Canceled' },
]

const activeFilterCount = computed(() => {
  let count = 0
  if (searchQuery.value.trim()) count++
  if (selectedCategory.value !== 'all') count++
  if (selectedStatus.value !== 'all') count++
  return count
})

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return products.value.filter((product) => {
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    const matchesCategory =
      selectedCategory.value === 'all' || product.category === selectedCategory.value
    const matchesStatus = selectedStatus.value === 'all' || product.status === selectedStatus.value
    return matchesQuery && matchesCategory && matchesStatus
  })
})

const displayedProducts = computed(() => {
  if (showAll.value || activeFilterCount.value > 0) {
    return filteredProducts.value
  }
  return filteredProducts.value.slice(0, props.initialLimit)
})

const tablePageSize = computed(() => (showAll.value ? 10 : props.initialLimit))

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'all'
  selectedStatus.value = 'all'
}

const handleSeeAll = () => {
  if (activeFilterCount.value > 0) {
    resetFilters()
    showAll.value = true
    return
  }
  showAll.value = !showAll.value
}

const statusColorMap: Record<Product['status'], 'success' | 'warning' | 'error'> = {
  Delivered: 'success',
  Pending: 'warning',
  Canceled: 'error',
}

const columns: ColumnDef<Product>[] = [
  {
    accessorKey: 'name',
    header: 'Products',
    cell: ({ row }) =>
      h('div', { class: 'flex items-center gap-3' }, [
        h('div', { class: 'h-[50px] w-[50px] shrink-0 overflow-hidden rounded-md' }, [
          h('img', { src: row.original.image, alt: row.original.name }),
        ]),
        h('div', [
          h(
            'p',
            { class: 'font-medium text-gray-800 text-theme-sm dark:text-white/90' },
            row.original.name,
          ),
          h(
            'span',
            { class: 'text-gray-500 text-theme-xs dark:text-gray-400' },
            `${row.original.variants} Variants`,
          ),
        ]),
      ]),
  },
  {
    accessorKey: 'category',
    header: 'Category',
  },
  {
    accessorKey: 'price',
    header: 'Price',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.original.status
      return h(BaseBadge, { color: statusColorMap[status], size: 'sm' }, () => status)
    },
  },
]
</script>
