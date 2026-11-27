<template>
  <div
    :class="[
      'inline-flex h-11 w-full items-center overflow-hidden rounded-lg border border-gray-300 bg-white shadow-theme-xs transition-colors focus-within:border-brand-300 focus-within:ring-3 focus-within:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:focus-within:border-brand-800',
      disabled ? 'opacity-60 cursor-not-allowed' : '',
      className,
    ]"
  >
    <button
      type="button"
      :disabled="disabled || isAtMin"
      aria-label="Decrease value"
      class="flex h-full w-10 shrink-0 items-center justify-center border-r border-gray-200 text-base font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/5"
      @click="decrement"
    >
      −
    </button>

    <div class="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
      <span v-if="prefix" class="text-sm text-gray-400 dark:text-gray-500">{{ prefix }}</span>
      <input
        type="number"
        :value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        class="w-full min-w-0 bg-transparent text-center text-sm font-medium text-gray-800 focus:outline-hidden dark:text-white/90 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        @input="onInput"
      />
      <span v-if="suffix" class="text-sm text-gray-400 dark:text-gray-500">{{ suffix }}</span>
    </div>

    <button
      type="button"
      :disabled="disabled || isAtMax"
      aria-label="Increase value"
      class="flex h-full w-10 shrink-0 items-center justify-center border-l border-gray-200 text-base font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/5"
      @click="increment"
    >
      +
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface BaseNumberInputProps {
  modelValue: number
  min?: number
  max?: number
  step?: number
  prefix?: string
  suffix?: string
  disabled?: boolean
  className?: string
}

const props = withDefaults(defineProps<BaseNumberInputProps>(), {
  min: undefined,
  max: undefined,
  step: 1,
  prefix: '',
  suffix: '',
  disabled: false,
  className: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const clamp = (val: number): number => {
  let next = val
  if (props.min !== undefined) next = Math.max(props.min, next)
  if (props.max !== undefined) next = Math.min(props.max, next)
  return Number(next.toFixed(6))
}

const isAtMin = computed(() => props.min !== undefined && props.modelValue <= props.min)
const isAtMax = computed(() => props.max !== undefined && props.modelValue >= props.max)

const increment = () => {
  if (props.disabled) return
  emit('update:modelValue', clamp(props.modelValue + props.step))
}

const decrement = () => {
  if (props.disabled) return
  emit('update:modelValue', clamp(props.modelValue - props.step))
}

const onInput = (event: Event) => {
  const raw = (event.target as HTMLInputElement).value
  if (raw === '') return
  const parsed = Number(raw)
  if (!Number.isNaN(parsed)) {
    emit('update:modelValue', clamp(parsed))
  }
}
</script>
