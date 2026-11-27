<template>
  <div ref="containerRef" class="relative inline-block">
    <div @click="toggle">
      <slot name="trigger" :is-open="isOpen" />
    </div>

    <div
      v-if="isOpen"
      :class="[
        'absolute z-50 min-w-60 rounded-xl border border-gray-200 bg-white p-4 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900',
        positionClasses[position],
        className,
      ]"
    >
      <div
        v-if="title || $slots.header"
        class="mb-2 border-b border-gray-100 pb-2 dark:border-gray-800"
      >
        <slot name="header">
          <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ title }}
          </h4>
        </slot>
      </div>
      <div class="text-sm text-gray-600 dark:text-gray-300">
        <slot :close="close" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useClickOutside } from '@/composables/useClickOutside'

export type PopoverPosition = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'

withDefaults(
  defineProps<{
    title?: string
    position?: PopoverPosition
    className?: string
  }>(),
  {
    title: '',
    position: 'bottom-start',
    className: '',
  },
)

const containerRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)

const toggle = () => {
  isOpen.value = !isOpen.value
}

const close = () => {
  isOpen.value = false
}

useClickOutside(containerRef, close)

const positionClasses: Record<PopoverPosition, string> = {
  'bottom-start': 'top-full left-0 mt-2',
  'bottom-end': 'top-full right-0 mt-2',
  'top-start': 'bottom-full left-0 mb-2',
  'top-end': 'bottom-full right-0 mb-2',
}
</script>
