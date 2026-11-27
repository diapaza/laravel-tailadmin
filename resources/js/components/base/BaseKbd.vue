<template>
  <kbd
    :class="[
      'inline-flex items-center justify-center rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-gray-500 shadow-2xs dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400',
      className,
    ]"
  >
    <slot />
  </kbd>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    className?: string
  }>(),
  {
    className: '',
  },
)
</script>
