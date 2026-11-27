<template>
  <div
    :class="[
      'flex gap-4',
      orientation === 'vertical' ? 'flex-row items-stretch' : 'flex-col',
      className,
    ]"
  >
    <slot name="start" :total-percent="totalPercent" :items="normalizedItems" />

    <ul
      v-if="showLabels && labelPosition === 'start'"
      :class="labelListClasses"
      aria-label="Meter legend"
    >
      <li
        v-for="item in normalizedItems"
        :key="item.label"
        class="inline-flex items-center gap-2 text-theme-sm"
      >
        <component
          :is="item.icon"
          v-if="item.icon"
          class="h-4 w-4 shrink-0"
          :class="item.textColorClass"
          :style="item.customTextStyle"
        />
        <span
          v-else
          class="h-2.5 w-2.5 shrink-0 rounded-full"
          :class="item.bgColorClass"
          :style="item.customBgStyle"
        />
        <span class="font-medium text-gray-700 dark:text-gray-300">{{ item.label }}</span>
        <span class="text-gray-500 dark:text-gray-400">({{ item.displayPercent }}%)</span>
      </li>
    </ul>

    <div
      role="meter"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="totalValue"
      :class="trackClasses"
    >
      <div
        v-for="item in normalizedItems"
        :key="item.label"
        :title="`${item.label}: ${item.displayPercent}%`"
        :class="[
          'transition-all duration-500 ease-out first:rounded-l-full last:rounded-r-full',
          orientation === 'vertical'
            ? 'w-full first:rounded-t-full first:rounded-bl-none last:rounded-b-full last:rounded-tr-none'
            : 'h-full',
          item.bgColorClass,
        ]"
        :style="
          orientation === 'vertical'
            ? { height: `${item.widthPercent}%`, ...item.customBgStyle }
            : { width: `${item.widthPercent}%`, ...item.customBgStyle }
        "
      />
    </div>

    <ul
      v-if="showLabels && labelPosition === 'end'"
      :class="labelListClasses"
      aria-label="Meter legend"
    >
      <li
        v-for="item in normalizedItems"
        :key="item.label"
        class="inline-flex items-center gap-2 text-theme-sm"
      >
        <component
          :is="item.icon"
          v-if="item.icon"
          class="h-4 w-4 shrink-0"
          :class="item.textColorClass"
          :style="item.customTextStyle"
        />
        <span
          v-else
          class="h-2.5 w-2.5 shrink-0 rounded-full"
          :class="item.bgColorClass"
          :style="item.customBgStyle"
        />
        <span class="font-medium text-gray-700 dark:text-gray-300">{{ item.label }}</span>
        <span class="text-gray-500 dark:text-gray-400">({{ item.displayPercent }}%)</span>
      </li>
    </ul>

    <slot name="end" :total-percent="totalPercent" :items="normalizedItems" />
  </div>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'

export type MeterColor = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'purple' | 'orange'

export interface MeterItem {
  label: string
  value: number
  color?: MeterColor | string
  icon?: Component
}

const props = withDefaults(
  defineProps<{
    items: MeterItem[]
    min?: number
    max?: number
    orientation?: 'horizontal' | 'vertical'
    labelPosition?: 'start' | 'end'
    showLabels?: boolean
    size?: 'sm' | 'md' | 'lg'
    className?: string
  }>(),
  {
    min: 0,
    max: 100,
    orientation: 'horizontal',
    labelPosition: 'end',
    showLabels: true,
    size: 'md',
    className: '',
  },
)

const paletteBg: Record<MeterColor, string> = {
  primary: 'bg-brand-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  error: 'bg-error-500',
  info: 'bg-blue-light-500',
  purple: 'bg-theme-purple-500',
  orange: 'bg-orange-500',
}

const paletteText: Record<MeterColor, string> = {
  primary: 'text-brand-500',
  success: 'text-success-500',
  warning: 'text-warning-500',
  error: 'text-error-500',
  info: 'text-blue-light-500',
  purple: 'text-theme-purple-500',
  orange: 'text-orange-500',
}

const defaultOrder: MeterColor[] = [
  'primary',
  'success',
  'warning',
  'info',
  'purple',
  'orange',
  'error',
]

const range = computed(() => Math.max(props.max - props.min, 1))

const totalValue = computed(() =>
  props.items.reduce((sum, item) => sum + Math.max(item.value, 0), 0),
)

const totalPercent = computed(() =>
  Math.min(100, Math.round((totalValue.value / range.value) * 100)),
)

const normalizedItems = computed(() =>
  props.items.map((item, idx) => {
    const colorKey = (item.color ?? defaultOrder[idx % defaultOrder.length]) as string
    const isSemantic = colorKey in paletteBg
    const pct = Math.max(0, (item.value / range.value) * 100)
    return {
      ...item,
      widthPercent: Math.min(100, pct),
      displayPercent: Math.round(pct),
      bgColorClass: isSemantic ? paletteBg[colorKey as MeterColor] : '',
      textColorClass: isSemantic ? paletteText[colorKey as MeterColor] : '',
      customBgStyle: isSemantic ? {} : { backgroundColor: colorKey },
      customTextStyle: isSemantic ? {} : { color: colorKey },
    }
  }),
)

const trackClasses = computed(() => {
  if (props.orientation === 'vertical') {
    const widths = { sm: 'w-2', md: 'w-3', lg: 'w-4' }
    return [
      'flex flex-col-reverse overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800 min-h-[160px]',
      widths[props.size],
    ]
  }
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' }
  return [
    'flex w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800',
    heights[props.size],
  ]
})

const labelListClasses = computed(() =>
  props.orientation === 'vertical'
    ? 'flex flex-col justify-center gap-2.5'
    : 'flex flex-wrap items-center gap-x-5 gap-y-2',
)
</script>
