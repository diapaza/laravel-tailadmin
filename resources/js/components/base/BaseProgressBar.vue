<template>
  <div :class="['w-full', className]">
    <div
      v-if="labelPosition === 'top' && (label || (showValue && mode === 'determinate'))"
      class="mb-1.5 flex items-center justify-between text-theme-sm"
    >
      <span class="font-medium text-gray-700 dark:text-gray-300">{{ label }}</span>
      <span
        v-if="showValue && mode === 'determinate'"
        class="font-medium text-gray-500 dark:text-gray-400"
      >
        {{ percentage }}%
      </span>
    </div>

    <div class="flex items-center gap-3">
      <div
        role="progressbar"
        :aria-valuemin="0"
        :aria-valuemax="max"
        :aria-valuenow="mode === 'determinate' ? clampedValue : undefined"
        :class="trackClasses"
      >
        <div
          v-if="mode === 'determinate'"
          :class="[
            'flex h-full items-center justify-center rounded-full transition-all duration-300 ease-out',
            colorClasses[color],
            striped ? 'progress-striped' : '',
          ]"
          :style="{ width: `${percentage}%` }"
        >
          <span
            v-if="showValue && labelPosition === 'inside' && size === 'lg' && percentage >= 12"
            class="px-2 text-[11px] font-semibold leading-none text-white"
          >
            {{ percentage }}%
          </span>
        </div>

        <div
          v-else
          :class="['progress-indeterminate h-full w-2/5 rounded-full', colorClasses[color]]"
        />
      </div>

      <span
        v-if="showValue && labelPosition === 'outside' && mode === 'determinate'"
        class="w-10 shrink-0 text-right text-theme-xs font-medium text-gray-600 dark:text-gray-400"
      >
        {{ percentage }}%
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    value?: number
    max?: number
    mode?: 'determinate' | 'indeterminate'
    color?: 'primary' | 'success' | 'warning' | 'error' | 'info'
    size?: 'sm' | 'md' | 'lg'
    showValue?: boolean
    labelPosition?: 'inside' | 'outside' | 'top'
    label?: string
    striped?: boolean
    className?: string
  }>(),
  {
    value: 0,
    max: 100,
    mode: 'determinate',
    color: 'primary',
    size: 'md',
    showValue: false,
    labelPosition: 'outside',
    label: '',
    striped: false,
    className: '',
  },
)

const colorClasses = {
  primary: 'bg-brand-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  error: 'bg-error-500',
  info: 'bg-blue-light-500',
}

const sizeClasses = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-5',
}

const clampedValue = computed(() => Math.min(Math.max(props.value, 0), props.max))
const percentage = computed(() =>
  props.max > 0 ? Math.round((clampedValue.value / props.max) * 100) : 0,
)

const trackClasses = computed(() => [
  'relative flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800',
  sizeClasses[props.size],
])
</script>

<style scoped>
.progress-indeterminate {
  animation: progress-slide 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

.progress-striped {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.2) 25%,
    transparent 25%,
    transparent 50%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.2) 75%,
    transparent 75%,
    transparent
  );
  background-size: 1rem 1rem;
}

@keyframes progress-slide {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(350%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .progress-indeterminate {
    animation-duration: 3s;
  }
}
</style>
