<template>
  <div ref="containerRef" :class="['relative inline-flex', className]">
    <div class="inline-flex overflow-hidden rounded-lg shadow-theme-xs">
      <button
        type="button"
        :disabled="disabled"
        :class="[
          'inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
          sizeClasses[size],
          variantClasses[variant].main,
        ]"
        @click="emit('click')"
      >
        {{ label }}
      </button>
      <button
        type="button"
        :disabled="disabled"
        aria-label="Toggle actions menu"
        :aria-expanded="isOpen"
        :class="[
          'inline-flex items-center justify-center border-l px-2.5 transition-colors disabled:cursor-not-allowed disabled:opacity-50',
          variantClasses[variant].toggle,
        ]"
        @click="isOpen = !isOpen"
      >
        <ChevronDownIcon :class="['h-4 w-4 transition-transform', isOpen ? 'rotate-180' : '']" />
      </button>
    </div>

    <div
      v-if="isOpen"
      class="absolute right-0 top-full z-50 mt-1.5 min-w-44 overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900"
    >
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        :disabled="item.disabled"
        :class="[
          'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-45',
          item.danger
            ? 'text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-500/10'
            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5',
        ]"
        @click="selectItem(item)"
      >
        <span>{{ item.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useClickOutside } from '@/composables/useClickOutside'
import ChevronDownIcon from '@/icons/ChevronDownIcon.vue'

export interface SplitButtonItem {
  key: string
  label: string
  danger?: boolean
  disabled?: boolean
}

withDefaults(
  defineProps<{
    label: string
    items: SplitButtonItem[]
    variant?: 'primary' | 'outline'
    size?: 'sm' | 'md'
    disabled?: boolean
    className?: string
  }>(),
  {
    variant: 'primary',
    size: 'md',
    disabled: false,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'click'): void
  (e: 'select', key: string): void
}>()

const containerRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)

useClickOutside(containerRef, () => {
  isOpen.value = false
})

const selectItem = (item: SplitButtonItem) => {
  if (item.disabled) return
  emit('select', item.key)
  isOpen.value = false
}

const sizeClasses = {
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-4 py-2.5 text-sm',
}

const variantClasses = {
  primary: {
    main: 'bg-brand-500 text-white hover:bg-brand-600',
    toggle: 'border-brand-400/50 bg-brand-500 text-white hover:bg-brand-600',
  },
  outline: {
    main: 'border border-r-0 border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-white/[0.03]',
    toggle:
      'border border-gray-300 bg-white text-gray-600 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-white/[0.03]',
  },
}
</script>
