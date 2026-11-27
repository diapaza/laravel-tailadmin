<template>
  <div class="space-y-6">
    <!-- Basic PickList -->
    <ComponentCard title="Basic">
      <BasePickList
        v-model="basicProducts"
        source-header="Available Products"
        target-header="Selected Products"
      >
        <template #option="{ item }">
          <div class="flex items-center justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <img
                :src="String(item.image)"
                :alt="String(item.name)"
                class="h-10 w-10 shrink-0 rounded-lg object-cover"
              />
              <div class="min-w-0">
                <p class="truncate text-sm font-medium text-gray-800 dark:text-white/90">
                  {{ item.name }}
                </p>
                <p class="text-theme-xs text-gray-500 dark:text-gray-400">
                  {{ item.category }}
                </p>
              </div>
            </div>
            <span class="shrink-0 text-sm font-semibold text-gray-800 dark:text-white/90">
              {{ item.price }}
            </span>
          </div>
        </template>
      </BasePickList>
    </ComponentCard>

    <!-- Checkbox & Drag-and-Drop -->
    <ComponentCard title="Checkbox & Drag-and-Drop">
      <BasePickList
        v-model="checkboxProducts"
        source-header="Catalog"
        target-header="Featured"
        show-checkboxes
      >
        <template #option="{ item }">
          <div class="flex items-center justify-between gap-2">
            <span class="truncate text-sm font-medium text-gray-800 dark:text-white/90">
              {{ item.name }}
            </span>
            <BaseBadge color="info" size="sm">
              {{ item.category }}
            </BaseBadge>
          </div>
        </template>
      </BasePickList>
    </ComponentCard>

    <!-- Filter (filterBy) -->
    <ComponentCard title="Filter (filterBy: name, category)">
      <BasePickList
        v-model="filteredProducts"
        source-header="All Items"
        target-header="Shortlist"
        filterable
        filter-by="name,category"
      >
        <template #option="{ item }">
          <div class="flex items-center justify-between gap-2">
            <div class="min-w-0">
              <p class="truncate text-sm font-medium text-gray-800 dark:text-white/90">
                {{ item.name }}
              </p>
              <p class="text-theme-xs text-gray-500 dark:text-gray-400">
                {{ item.category }}
              </p>
            </div>
            <span class="text-theme-xs font-semibold text-gray-600 dark:text-gray-300">
              {{ item.price }}
            </span>
          </div>
        </template>
      </BasePickList>
    </ComponentCard>

    <!-- Shared Composition -->
    <RolePermissionsPickList />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BasePickList from '@/components/base/BasePickList.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import RolePermissionsPickList from '@/components/shared/RolePermissionsPickList.vue'
import { recentProducts } from '@/data/products'

interface PickProduct extends Record<string, unknown> {
  id: number
  name: string
  category: string
  price: string
  image: string
}

const mapProducts = (): PickProduct[] =>
  recentProducts.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    image: p.image,
  }))

const basicProducts = ref<[PickProduct[], PickProduct[]]>([
  mapProducts().slice(0, 5),
  mapProducts().slice(5),
])

const checkboxProducts = ref<[PickProduct[], PickProduct[]]>([
  mapProducts().slice(0, 6),
  mapProducts().slice(6),
])

const filteredProducts = ref<[PickProduct[], PickProduct[]]>([
  mapProducts().slice(0, 5),
  mapProducts().slice(5),
])
</script>
