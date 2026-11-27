<template>
  <div
    :class="[
      'divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white dark:divide-gray-800 dark:border-gray-800 dark:bg-white/[0.03]',
      className,
    ]"
  >
    <div v-for="item in items" :key="item.key">
      <button
        type="button"
        :disabled="item.disabled"
        :aria-expanded="isOpen(item.key)"
        class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-white/[0.03]"
        @click="toggle(item.key)"
      >
        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ item.title }}
          </p>
          <p v-if="item.subtitle" class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            {{ item.subtitle }}
          </p>
        </div>

        <ChevronDownIcon
          :class="[
            'h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 dark:text-gray-400',
            isOpen(item.key) ? 'rotate-180 text-brand-500 dark:text-brand-400' : '',
          ]"
        />
      </button>

      <div
        v-show="isOpen(item.key)"
        class="border-t border-gray-100 bg-gray-50/50 px-5 py-4 text-sm text-gray-600 dark:border-gray-800/70 dark:bg-white/[0.01] dark:text-gray-300"
      >
        <slot name="item" :item="item">
          {{ item.content }}
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ChevronDownIcon from '@/icons/ChevronDownIcon.vue'

export interface AccordionItem {
  key: string
  title: string
  subtitle?: string
  content?: string
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    items: AccordionItem[]
    multiple?: boolean
    defaultOpen?: string[]
    className?: string
  }>(),
  {
    multiple: false,
    defaultOpen: () => [],
    className: '',
  },
)

const openKeys = ref<Set<string>>(new Set(props.defaultOpen))

const isOpen = (key: string) => openKeys.value.has(key)

const toggle = (key: string) => {
  const next = new Set(openKeys.value)
  if (next.has(key)) {
    next.delete(key)
  } else {
    if (!props.multiple) next.clear()
    next.add(key)
  }
  openKeys.value = next
}
</script>
