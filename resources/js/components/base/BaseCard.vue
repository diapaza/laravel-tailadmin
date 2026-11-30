<template>
  <div
    :class="[
      'rounded-2xl border border-gray-200 bg-white shadow-theme-sm dark:border-gray-800 dark:bg-white/[0.03]',
      cardClass,
    ]"
  >
    <div
      v-if="$slots.header || title"
      class="border-b border-gray-100 px-6 py-5 dark:border-gray-800"
    >
      <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 v-if="title" class="text-base font-medium text-gray-800 dark:text-white/90">
            {{ title }}
          </h3>
          <p v-if="description" class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ description }}
          </p>
        </div>
        <div>
          <slot name="header" />
        </div>
      </div>
    </div>

    <div :class="['border-t border-gray-100 p-4 dark:border-gray-800 sm:p-6', contentClass]">
      <slot />
    </div>

    <div v-if="$slots.footer" class="border-t border-gray-100 px-6 py-4 dark:border-gray-800">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    description?: string
    cardClass?: string
    contentClass?: string
  }>(),
  {
    title: '',
    description: '',
    cardClass: '',
    contentClass: '',
  },
)
</script>
