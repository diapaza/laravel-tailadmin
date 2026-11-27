<template>
  <div :class="groupClasses">
    <div
      v-if="$slots.prepend"
      class="flex shrink-0 items-center border-r border-gray-200 px-3.5 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400"
    >
      <slot name="prepend" />
    </div>

    <div class="min-w-0 flex-1">
      <slot />
    </div>

    <div
      v-if="$slots.append"
      class="flex shrink-0 items-center border-l border-gray-200 px-3.5 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400"
    >
      <slot name="append" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    state?: 'default' | 'error' | 'success'
    disabled?: boolean
    className?: string
  }>(),
  {
    state: 'default',
    disabled: false,
    className: '',
  },
)

const stateClasses = {
  default:
    'border-gray-300 focus-within:border-brand-300 focus-within:ring-brand-500/10 dark:border-gray-700 dark:focus-within:border-brand-800',
  error:
    'border-error-300 focus-within:border-error-300 focus-within:ring-error-500/10 dark:border-error-700 dark:focus-within:border-error-800',
  success:
    'border-success-300 focus-within:border-success-300 focus-within:ring-success-500/10 dark:border-success-700 dark:focus-within:border-success-800',
}

const groupClasses = computed(() => [
  'flex h-11 w-full items-stretch rounded-lg border bg-transparent shadow-theme-xs transition-colors focus-within:ring-3 dark:bg-gray-900',
  stateClasses[props.state],
  props.disabled ? 'opacity-50 pointer-events-none' : '',
  props.className,
])
</script>
