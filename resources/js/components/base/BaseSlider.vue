<template>
  <div :class="['w-full space-y-2', className]">
    <div v-if="label || showValue" class="flex items-center justify-between gap-2">
      <span v-if="label" class="text-sm font-medium text-gray-700 dark:text-gray-300">
        {{ label }}
      </span>
      <span
        v-if="showValue"
        class="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
      >
        {{ modelValue }}{{ unit }}
      </span>
    </div>

    <div class="relative flex items-center">
      <div class="relative h-2 w-full rounded-full bg-gray-200 dark:bg-gray-800">
        <div
          class="absolute top-0 left-0 h-full rounded-full bg-brand-500 transition-all duration-75"
          :style="{ width: `${percentage}%` }"
        />
      </div>

      <input
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="modelValue"
        :disabled="disabled"
        class="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent accent-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
        @input="onInput"
      />
    </div>

    <div
      v-if="showMinMax"
      class="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500"
    >
      <span>{{ min }}{{ unit }}</span>
      <span>{{ max }}{{ unit }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface BaseSliderProps {
  modelValue: number
  min?: number
  max?: number
  step?: number
  label?: string
  unit?: string
  showValue?: boolean
  showMinMax?: boolean
  disabled?: boolean
  className?: string
}

const props = withDefaults(defineProps<BaseSliderProps>(), {
  min: 0,
  max: 100,
  step: 1,
  label: '',
  unit: '',
  showValue: true,
  showMinMax: true,
  disabled: false,
  className: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const percentage = computed(() => {
  if (props.max <= props.min) return 0
  const clamped = Math.min(props.max, Math.max(props.min, props.modelValue))
  return ((clamped - props.min) / (props.max - props.min)) * 100
})

const onInput = (event: Event) => {
  const val = Number((event.target as HTMLInputElement).value)
  emit('update:modelValue', val)
}
</script>
