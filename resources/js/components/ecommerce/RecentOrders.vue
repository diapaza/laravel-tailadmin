<template>
  <BaseCard title="Recent Orders">
    <template #header>
      <div class="flex items-center gap-3">
        <BaseButton variant="outline" size="sm">
          <svg
            class="stroke-current fill-white dark:fill-gray-800"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.29004 5.90393H17.7067"
              stroke=""
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M17.7075 14.0961H2.29085"
              stroke=""
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12.0826 3.33331C13.5024 3.33331 14.6534 4.48431 14.6534 5.90414C14.6534 7.32398 13.5024 8.47498 12.0826 8.47498C10.6627 8.47498 9.51172 7.32398 9.51172 5.90415C9.51172 4.48432 10.6627 3.33331 12.0826 3.33331Z"
              fill=""
              stroke=""
              stroke-width="1.5"
            />
            <path
              d="M7.91745 11.525C6.49762 11.525 5.34662 12.676 5.34662 14.0959C5.34661 15.5157 6.49762 16.6667 7.91745 16.6667C9.33728 16.6667 10.4883 15.5157 10.4883 14.0959C10.4883 12.676 9.33728 11.525 7.91745 11.525Z"
              fill=""
              stroke=""
              stroke-width="1.5"
            />
          </svg>
          Filter
        </BaseButton>

        <BaseButton variant="outline" size="sm"> See all </BaseButton>
      </div>
    </template>

    <BaseDataTable :columns="columns" :data="products" />
  </BaseCard>
</template>

<script setup lang="ts">
import { h, ref } from 'vue'
import type { ColumnDef } from '@tanstack/vue-table'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseDataTable from '@/components/base/BaseDataTable.vue'
import { recentProducts } from '@/data/products'
import type { Product } from '@/types'

const products = ref<Product[]>(recentProducts)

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
