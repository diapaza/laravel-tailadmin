<template>
  <nav aria-label="Breadcrumb" :class="['flex items-center', className]">
    <ol class="flex flex-wrap items-center gap-1.5 text-sm">
      <li
        v-for="(item, idx) in items"
        :key="`${item.label}-${idx}`"
        class="inline-flex items-center gap-1.5"
      >
        <router-link
          v-if="item.to && idx < items.length - 1"
          :to="item.to"
          class="text-gray-500 transition-colors hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400"
        >
          {{ item.label }}
        </router-link>
        <span
          v-else
          :class="
            idx === items.length - 1
              ? 'font-medium text-gray-800 dark:text-white/90'
              : 'text-gray-500 dark:text-gray-400'
          "
        >
          {{ item.label }}
        </span>

        <span
          v-if="idx < items.length - 1"
          class="text-gray-400 dark:text-gray-600"
          aria-hidden="true"
        >
          {{ separator }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  to?: string
}

withDefaults(
  defineProps<{
    items: BreadcrumbItem[]
    separator?: string
    className?: string
  }>(),
  {
    separator: '/',
    className: '',
  },
)
</script>
