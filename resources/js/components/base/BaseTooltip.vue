<template>
  <span class="group relative inline-flex items-center">
    <slot />
    <span
      role="tooltip"
      :class="[
        'pointer-events-none invisible absolute z-50 whitespace-nowrap rounded-lg bg-gray-900 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-theme-md transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 dark:bg-gray-800',
        positionClasses[position],
        className,
      ]"
    >
      {{ text }}
    </span>
  </span>
</template>

<script setup lang="ts">
export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

withDefaults(
  defineProps<{
    text: string
    position?: TooltipPosition
    className?: string
  }>(),
  {
    position: 'top',
    className: '',
  },
)

const positionClasses: Record<TooltipPosition, string> = {
  top: 'bottom-full left-1/2 mb-2 -translate-x-1/2',
  bottom: 'top-full left-1/2 mt-2 -translate-x-1/2',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2',
}
</script>
