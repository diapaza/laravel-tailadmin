<template>
  <div
    class="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03] sm:p-5"
  >
    <div class="flex items-center gap-4">
      <BaseProgressSpinner
        :mode="mode"
        :value="value"
        :color="color"
        size="md"
        :show-value="mode === 'determinate'"
      />

      <div class="min-w-0 flex-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h4 class="truncate text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ title }}
          </h4>
          <BaseBadge :color="color" size="sm">
            {{ statusLabel }}
          </BaseBadge>
        </div>
        <p v-if="subtitle" class="mt-0.5 text-theme-xs text-gray-500 dark:text-gray-400">
          {{ subtitle }}
        </p>

        <BaseProgressBar
          class="mt-3"
          :mode="mode"
          :value="value"
          :color="color"
          size="sm"
          :show-value="mode === 'determinate'"
          label-position="outside"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseProgressBar from '@/components/base/BaseProgressBar.vue'
import BaseProgressSpinner from '@/components/base/BaseProgressSpinner.vue'

withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    statusLabel: string
    mode?: 'determinate' | 'indeterminate'
    value?: number
    color?: 'primary' | 'success' | 'warning' | 'error' | 'info'
  }>(),
  {
    subtitle: '',
    mode: 'determinate',
    value: 0,
    color: 'primary',
  },
)
</script>
