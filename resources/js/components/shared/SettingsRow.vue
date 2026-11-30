<template>
  <div
    class="flex flex-col gap-3 border-b border-gray-100 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800"
  >
    <div class="min-w-0 flex-1 pr-4">
      <p class="text-sm font-medium text-gray-800 dark:text-white/90">
        {{ title }}
      </p>
      <p v-if="description" class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
        {{ description }}
      </p>
    </div>
    <div class="shrink-0">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>
