<template>
  <div
    class="flex flex-col gap-3 border-b border-gray-100 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800"
  >
    <div class="flex min-w-0 flex-1 items-start gap-3 pr-4">
      <div
        v-if="icon"
        :class="[
          'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
          toneClasses[iconTone],
        ]"
      >
        <component :is="icon" class="h-4 w-4" />
      </div>

      <div class="min-w-0 flex-1">
        <p class="text-sm font-medium text-gray-800 dark:text-white/90">
          {{ title }}
        </p>
        <p v-if="description" class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
          {{ description }}
        </p>
      </div>
    </div>

    <div class="shrink-0">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

export type SettingsIconTone = 'brand' | 'success' | 'warning' | 'error' | 'neutral'

withDefaults(
  defineProps<{
    title: string
    description?: string
    icon?: Component
    iconTone?: SettingsIconTone
  }>(),
  {
    description: '',
    icon: undefined,
    iconTone: 'neutral',
  },
)

const toneClasses: Record<SettingsIconTone, string> = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400',
  error: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400',
  neutral: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300',
}
</script>
