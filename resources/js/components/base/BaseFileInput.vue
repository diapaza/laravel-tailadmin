<template>
  <input
    :id="id"
    :name="name"
    type="file"
    :accept="accept"
    :multiple="multiple"
    :disabled="disabled"
    :class="inputClasses"
    @change="onChange"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    id?: string
    name?: string
    accept?: string
    multiple?: boolean
    disabled?: boolean
    state?: 'default' | 'error' | 'success'
    className?: string
  }>(),
  {
    multiple: false,
    disabled: false,
    state: 'default',
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', files: File | File[] | null): void
  (e: 'change', event: Event): void
}>()

const stateClasses = {
  default:
    'border-gray-300 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700 dark:focus:border-brand-800',
  error:
    'border-error-300 focus:border-error-300 focus:ring-error-500/10 dark:border-error-700 dark:focus:border-error-800',
  success:
    'border-success-300 focus:border-success-300 focus:ring-success-500/10 dark:border-success-700 dark:focus:border-success-800',
}

const inputClasses = computed(() => [
  'h-11 w-full overflow-hidden rounded-lg border bg-transparent text-sm text-gray-500 shadow-theme-xs transition-colors',
  'file:mr-5 file:border-collapse file:cursor-pointer file:rounded-l-lg file:border-0 file:border-r file:border-solid file:border-gray-200 file:bg-gray-50 file:py-3 file:pl-3.5 file:pr-3 file:text-sm file:text-gray-700 hover:file:bg-gray-100',
  'placeholder:text-gray-400 focus:outline-hidden focus:ring-3',
  'dark:bg-gray-900 dark:text-white/90 dark:file:border-gray-800 dark:file:bg-white/[0.03] dark:file:text-gray-400 dark:placeholder:text-gray-400',
  stateClasses[props.state],
  props.disabled ? 'opacity-50 cursor-not-allowed' : '',
  props.className,
])

const onChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const fileList = target.files
  if (!fileList || fileList.length === 0) {
    emit('update:modelValue', null)
  } else if (props.multiple) {
    emit('update:modelValue', Array.from(fileList))
  } else {
    emit('update:modelValue', fileList[0])
  }
  emit('change', event)
}
</script>
