<template>
  <div
    :class="[
      'w-full',
      orientation === 'vertical' ? 'flex flex-col gap-5 sm:flex-row' : 'flex flex-col',
      className,
    ]"
  >
    <!-- Tab List -->
    <div
      role="tablist"
      :aria-orientation="orientation"
      :class="tabListClasses"
      @keydown="onKeyDown"
    >
      <button
        v-for="tab in tabs"
        :id="`tab-${uid}-${tab.value}`"
        :key="tab.value"
        type="button"
        role="tab"
        :disabled="tab.disabled"
        :aria-selected="activeValue === tab.value"
        :aria-controls="`panel-${uid}-${tab.value}`"
        :tabindex="activeValue === tab.value ? 0 : -1"
        :class="getTabClasses(tab)"
        @click="selectTab(tab)"
      >
        <slot name="tab" :tab="tab" :is-active="activeValue === tab.value">
          <component
            :is="tab.icon"
            v-if="tab.icon"
            class="h-4 w-4 shrink-0"
            :class="
              activeValue === tab.value
                ? 'text-brand-500 dark:text-brand-400'
                : 'text-gray-400 dark:text-gray-500'
            "
          />
          <span class="truncate">{{ tab.label }}</span>
          <span
            v-if="tab.badge !== undefined"
            :class="[
              'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold',
              activeValue === tab.value
                ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/20 dark:text-brand-300'
                : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
            ]"
          >
            {{ tab.badge }}
          </span>
        </slot>
      </button>
    </div>

    <!-- Tab Panel -->
    <div
      v-if="currentTab"
      :id="`panel-${uid}-${currentTab.value}`"
      role="tabpanel"
      :aria-labelledby="`tab-${uid}-${currentTab.value}`"
      :class="['min-w-0 flex-1', orientation === 'horizontal' ? 'pt-4' : '', panelClass]"
    >
      <slot :name="`panel-${currentTab.value}`" :tab="currentTab">
        <slot :active-tab="activeValue" :current-tab="currentTab" />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'

export interface TabItem {
  value: string | number
  label: string
  icon?: Component
  badge?: string | number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    tabs: TabItem[]
    modelValue?: string | number
    variant?: 'underline' | 'pills' | 'bordered'
    orientation?: 'horizontal' | 'vertical'
    fullWidth?: boolean
    scrollable?: boolean
    className?: string
    panelClass?: string
  }>(),
  {
    variant: 'underline',
    orientation: 'horizontal',
    fullWidth: false,
    scrollable: false,
    className: '',
    panelClass: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', tab: TabItem): void
}>()

const uid = Math.random().toString(36).slice(2, 8)

const firstEnabledValue = () => props.tabs.find((t) => !t.disabled)?.value ?? props.tabs[0]?.value

const internalValue = ref<string | number | undefined>(props.modelValue ?? firstEnabledValue())

watch(
  () => props.modelValue,
  (val) => {
    if (val !== undefined) {
      internalValue.value = val
    }
  },
)

watch(
  () => props.tabs,
  (newTabs) => {
    const exists = newTabs.some((t) => t.value === internalValue.value && !t.disabled)
    if (!exists) {
      const fallback = firstEnabledValue()
      internalValue.value = fallback
      if (fallback !== undefined && props.modelValue !== undefined) {
        emit('update:modelValue', fallback)
      }
    }
  },
  { deep: true },
)

const activeValue = computed(() =>
  props.modelValue !== undefined ? props.modelValue : internalValue.value,
)

const currentTab = computed(
  () => props.tabs.find((t) => t.value === activeValue.value) ?? props.tabs[0] ?? null,
)

const tabListClasses = computed(() => {
  const isVertical = props.orientation === 'vertical'
  const base = isVertical
    ? 'flex flex-row gap-1 overflow-x-auto sm:w-52 sm:shrink-0 sm:flex-col sm:overflow-visible'
    : ['flex items-center', props.scrollable ? 'overflow-x-auto no-scrollbar' : 'flex-wrap']

  if (props.variant === 'underline') {
    return [
      base,
      isVertical
        ? 'border-b border-gray-200 dark:border-gray-800 sm:border-b-0 sm:border-r sm:pr-3'
        : 'gap-1 border-b border-gray-200 dark:border-gray-800',
    ]
  }

  if (props.variant === 'pills') {
    return [base, 'gap-1 rounded-xl bg-gray-100 p-1 dark:bg-gray-900']
  }

  return [
    base,
    'gap-1.5 rounded-xl border border-gray-200 bg-gray-50/70 p-1.5 dark:border-gray-800 dark:bg-white/[0.02]',
  ]
})

const getTabClasses = (tab: TabItem) => {
  const isActive = activeValue.value === tab.value
  const isVertical = props.orientation === 'vertical'

  const common = [
    'inline-flex items-center gap-2 whitespace-nowrap text-theme-sm font-medium transition-all focus:outline-hidden',
    props.fullWidth && !isVertical ? 'flex-1 justify-center' : '',
    isVertical ? 'sm:w-full sm:justify-start' : '',
    tab.disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer',
  ]

  if (props.variant === 'underline') {
    return [
      ...common,
      isVertical ? 'rounded-lg px-3.5 py-2.5' : '-mb-px border-b-2 px-4 py-2.5',
      isActive
        ? isVertical
          ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
          : 'border-brand-500 text-brand-600 dark:border-brand-400 dark:text-brand-400'
        : isVertical
          ? 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
          : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-gray-700 dark:hover:text-gray-200',
    ]
  }

  if (props.variant === 'pills') {
    return [
      ...common,
      'rounded-lg px-3.5 py-2',
      isActive
        ? 'bg-white text-gray-900 shadow-theme-xs dark:bg-gray-800 dark:text-white'
        : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white',
    ]
  }

  return [
    ...common,
    'rounded-lg px-3.5 py-2 border',
    isActive
      ? 'border-brand-200 bg-white text-brand-600 shadow-theme-xs dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-400'
      : 'border-transparent text-gray-600 hover:bg-white/60 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white',
  ]
}

const selectTab = (tab: TabItem) => {
  if (tab.disabled) return
  internalValue.value = tab.value
  emit('update:modelValue', tab.value)
  emit('change', tab)
}

const onKeyDown = (event: KeyboardEvent) => {
  const enabledTabs = props.tabs.filter((t) => !t.disabled)
  if (enabledTabs.length === 0) return

  const currentIdx = enabledTabs.findIndex((t) => t.value === activeValue.value)
  const isVertical = props.orientation === 'vertical'
  const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight'
  const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft'

  let targetIndex = -1
  if (event.key === nextKey) {
    targetIndex = (currentIdx + 1) % enabledTabs.length
  } else if (event.key === prevKey) {
    targetIndex = (currentIdx - 1 + enabledTabs.length) % enabledTabs.length
  } else if (event.key === 'Home') {
    targetIndex = 0
  } else if (event.key === 'End') {
    targetIndex = enabledTabs.length - 1
  }

  if (targetIndex >= 0) {
    event.preventDefault()
    const targetTab = enabledTabs[targetIndex]
    selectTab(targetTab)
    const btn = document.getElementById(`tab-${uid}-${targetTab.value}`)
    btn?.focus()
  }
}
</script>
