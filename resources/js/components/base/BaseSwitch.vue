<template>
  <label
    :class="[
      'inline-flex items-center gap-3 select-none',
      disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
      className,
    ]"
  >
    <button
      type="button"
      role="switch"
      :aria-checked="modelValue"
      :disabled="disabled"
      :class="[
        'relative inline-flex shrink-0 items-center transition-colors duration-200 focus:outline-hidden focus:ring-3 focus:ring-brand-500/20',
        rounded === 'lg' ? softRoundedClasses[size] : 'rounded-full',
        variant === 'soft' ? softTrackSizeClasses[size] : trackSizeClasses[size],
        modelValue
          ? activeColorClasses[color]
          : variant === 'soft'
            ? 'bg-slate-300/90 dark:bg-slate-700'
            : 'bg-gray-200 dark:bg-gray-700',
      ]"
      @click="toggle"
    >
      <span
        :class="[
          'inline-block transform rounded-full shadow-theme-xs transition-all duration-200',
          variant === 'soft' ? softThumbSizeClasses[size] : thumbSizeClasses[size],
          variant === 'soft'
            ? modelValue
              ? `${softThumbTranslateClasses[size]} bg-white`
              : 'translate-x-1 bg-slate-600 dark:bg-slate-300'
            : modelValue
              ? `${thumbTranslateClasses[size]} bg-white`
              : 'translate-x-0.5 bg-white',
        ]"
      />
    </button>

    <span v-if="label || description || $slots.default" class="flex flex-col">
      <slot>
        <span v-if="label" class="text-sm font-medium text-gray-800 dark:text-white/90">
          {{ label }}
        </span>
        <span v-if="description" class="text-xs text-gray-500 dark:text-gray-400">
          {{ description }}
        </span>
      </slot>
    </span>
  </label>
</template>

<script setup lang="ts">
export interface BaseSwitchProps {
  modelValue: boolean
  label?: string
  description?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'soft'
  rounded?: 'full' | 'lg'
  color?: 'primary' | 'success' | 'warning' | 'error'
  disabled?: boolean
  className?: string
}

const props = withDefaults(defineProps<BaseSwitchProps>(), {
  label: '',
  description: '',
  size: 'md',
  variant: 'default',
  rounded: 'full',
  color: 'primary',
  disabled: false,
  className: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}>()

const toggle = () => {
  if (props.disabled) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}

const trackSizeClasses = {
  sm: 'h-5 w-9',
  md: 'h-6 w-11',
  lg: 'h-7 w-13',
}

const thumbSizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
}

const thumbTranslateClasses = {
  sm: 'translate-x-[18px]',
  md: 'translate-x-[22px]',
  lg: 'translate-x-[26px]',
}

const softTrackSizeClasses = {
  sm: 'h-6 w-11',
  md: 'h-8 w-14',
  lg: 'h-10 w-18',
}

const softThumbSizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
}

const softThumbTranslateClasses = {
  sm: 'translate-x-6',
  md: 'translate-x-7',
  lg: 'translate-x-9',
}

const softRoundedClasses = {
  sm: 'rounded-lg',
  md: 'rounded-[10px]',
  lg: 'rounded-2xl',
}

const activeColorClasses = {
  primary: 'bg-brand-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  error: 'bg-error-500',
}
</script>
