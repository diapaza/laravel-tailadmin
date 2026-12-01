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
          class="inline-flex items-center gap-1.5 text-gray-500 transition-colors hover:text-brand-500 dark:text-gray-400 dark:hover:text-brand-400"
        >
          <component :is="item.icon" v-if="item.icon" class="h-3.5 w-3.5 shrink-0" />
          <span>{{ item.label }}</span>
        </router-link>
        <span
          v-else
          :class="[
            'inline-flex items-center gap-1.5',
            idx === items.length - 1
              ? 'font-medium text-gray-800 dark:text-white/90'
              : 'text-gray-500 dark:text-gray-400',
          ]"
        >
          <component :is="item.icon" v-if="item.icon" class="h-3.5 w-3.5 shrink-0" />
          <span>{{ item.label }}</span>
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
import type { Component } from 'vue'

export interface BreadcrumbItem {
  label: string
  to?: string
  icon?: Component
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
