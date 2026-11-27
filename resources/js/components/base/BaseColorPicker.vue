<template>
  <div :class="['space-y-2.5', className]">
    <div class="flex items-center gap-2.5">
      <label
        :class="[
          'relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-300 shadow-theme-xs dark:border-gray-700',
          disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        ]"
        :style="{ backgroundColor: modelValue }"
      >
        <input
          type="color"
          :value="modelValue"
          :disabled="disabled"
          class="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          @input="onNativeInput"
        />
      </label>

      <input
        type="text"
        :value="modelValue"
        :disabled="disabled"
        maxlength="7"
        placeholder="#465FFF"
        class="h-10 w-32 rounded-lg border border-gray-300 bg-transparent px-3 font-mono text-sm uppercase text-gray-800 shadow-theme-xs focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
        @input="onHexInput"
      />
    </div>

    <div v-if="swatches.length > 0" class="flex flex-wrap gap-2">
      <button
        v-for="color in swatches"
        :key="color"
        type="button"
        :disabled="disabled"
        :title="color"
        :class="[
          'h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50',
          modelValue.toLowerCase() === color.toLowerCase()
            ? 'border-gray-900 ring-2 ring-brand-500/30 dark:border-white'
            : 'border-white shadow-xs dark:border-gray-800',
        ]"
        :style="{ backgroundColor: color }"
        @click="!disabled && emit('update:modelValue', color)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
export interface BaseColorPickerProps {
  modelValue: string
  swatches?: string[]
  disabled?: boolean
  className?: string
}

withDefaults(defineProps<BaseColorPickerProps>(), {
  swatches: () => [
    '#465FFF',
    '#0EA5E9',
    '#10B981',
    '#F59E0B',
    '#EF4444',
    '#8B5CF6',
    '#EC4899',
    '#1D2D44',
  ],
  disabled: false,
  className: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const onNativeInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value.toUpperCase())
}

const onHexInput = (e: Event) => {
  const val = (e.target as HTMLInputElement).value.trim()
  if (/^#[0-9A-Fa-f]{6}$/.test(val)) {
    emit('update:modelValue', val.toUpperCase())
  }
}
</script>
