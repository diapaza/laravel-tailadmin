<template>
  <div
    role="progressbar"
    :aria-valuemin="0"
    :aria-valuemax="100"
    :aria-valuenow="mode === 'determinate' ? clampedValue : undefined"
    :aria-label="label || 'Loading'"
    :class="['inline-flex flex-col items-center justify-center gap-2', className]"
  >
    <div :class="['relative inline-flex items-center justify-center', dimensionClass]">
      <svg
        :class="['h-full w-full -rotate-90', mode === 'indeterminate' ? 'spinner-rotate' : '']"
        viewBox="0 0 48 48"
        fill="none"
      >
        <circle
          cx="24"
          cy="24"
          :r="radius"
          :stroke-width="strokeWidth"
          class="stroke-gray-200 dark:stroke-gray-800"
        />
        <circle
          cx="24"
          cy="24"
          :r="radius"
          :stroke-width="strokeWidth"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="mode === 'determinate' ? determinateOffset : undefined"
          :class="[
            colorClasses[color],
            mode === 'indeterminate'
              ? 'spinner-dash'
              : 'transition-[stroke-dashoffset] duration-300 ease-out',
          ]"
        />
      </svg>

      <span
        v-if="showValue && mode === 'determinate'"
        :class="['absolute font-semibold text-gray-800 dark:text-white/90', valueTextClass]"
      >
        {{ Math.round(clampedValue) }}%
      </span>
    </div>

    <span v-if="label" class="text-theme-xs font-medium text-gray-500 dark:text-gray-400">
      {{ label }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    mode?: 'indeterminate' | 'determinate'
    value?: number
    size?: 'sm' | 'md' | 'lg' | 'xl'
    strokeWidth?: number
    color?: 'primary' | 'success' | 'warning' | 'error' | 'info'
    showValue?: boolean
    label?: string
    className?: string
  }>(),
  {
    mode: 'indeterminate',
    value: 0,
    size: 'md',
    strokeWidth: 4,
    color: 'primary',
    showValue: false,
    label: '',
    className: '',
  },
)

const colorClasses = {
  primary: 'stroke-brand-500',
  success: 'stroke-success-500',
  warning: 'stroke-warning-500',
  error: 'stroke-error-500',
  info: 'stroke-blue-light-500',
}

const dimensionMap = {
  sm: 'h-7 w-7',
  md: 'h-11 w-11',
  lg: 'h-16 w-16',
  xl: 'h-20 w-20',
}

const valueTextMap = {
  sm: 'text-[9px]',
  md: 'text-[11px]',
  lg: 'text-xs',
  xl: 'text-sm',
}

const dimensionClass = computed(() => dimensionMap[props.size])
const valueTextClass = computed(() => valueTextMap[props.size])

const radius = computed(() => 24 - props.strokeWidth / 2 - 1)
const circumference = computed(() => 2 * Math.PI * radius.value)
const clampedValue = computed(() => Math.min(Math.max(props.value, 0), 100))
const determinateOffset = computed(() => circumference.value * (1 - clampedValue.value / 100))
</script>

<style scoped>
.spinner-rotate {
  animation: spinner-spin 2.2s linear infinite;
}

.spinner-dash {
  stroke-dasharray: 85, 150;
  stroke-dashoffset: 0;
  animation: spinner-stroke 2.2s ease-in-out infinite;
}

@keyframes spinner-spin {
  100% {
    transform: rotate(360deg);
  }
}

@keyframes spinner-stroke {
  0% {
    stroke-dasharray: 1, 150;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 85, 150;
    stroke-dashoffset: -35;
  }
  100% {
    stroke-dasharray: 85, 150;
    stroke-dashoffset: -124;
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner-rotate {
    animation-duration: 3s;
  }
  .spinner-dash {
    animation: none;
    stroke-dasharray: 65, 150;
  }
}
</style>
