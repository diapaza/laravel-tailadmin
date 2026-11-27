<template>
  <div
    :class="[
      'flex min-h-11 w-full flex-wrap items-center gap-1.5 rounded-lg border border-gray-300 bg-transparent px-3 py-2 text-sm shadow-theme-xs transition-colors focus-within:border-brand-300 focus-within:ring-3 focus-within:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:focus-within:border-brand-800',
      disabled ? 'cursor-not-allowed opacity-60' : 'cursor-text',
      className,
    ]"
    @click="inputRef?.focus()"
  >
    <span
      v-for="(tag, idx) in modelValue"
      :key="`${tag}-${idx}`"
      class="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
    >
      <span>{{ tag }}</span>
      <button
        v-if="!disabled"
        type="button"
        class="rounded-full p-0.5 text-brand-500 hover:bg-brand-100 hover:text-brand-700 dark:hover:bg-brand-500/25"
        :aria-label="`Remove ${tag}`"
        @click.stop="removeTag(idx)"
      >
        ×
      </button>
    </span>

    <input
      ref="inputRef"
      v-model="draft"
      type="text"
      :disabled="disabled || isAtMax"
      :placeholder="isAtMax ? `Max ${maxTags} tags` : placeholder"
      class="min-w-[120px] flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:text-white/90 dark:placeholder:text-white/30"
      @keydown="onKeydown"
      @blur="addDraft"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

export interface BaseTagInputProps {
  modelValue: string[]
  placeholder?: string
  maxTags?: number
  allowDuplicates?: boolean
  disabled?: boolean
  className?: string
}

const props = withDefaults(defineProps<BaseTagInputProps>(), {
  placeholder: 'Type and press Enter...',
  maxTags: undefined,
  allowDuplicates: false,
  disabled: false,
  className: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string[]): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const draft = ref('')

const isAtMax = computed(
  () => props.maxTags !== undefined && props.modelValue.length >= props.maxTags,
)

const addDraft = () => {
  const value = draft.value.trim()
  if (!value || props.disabled || isAtMax.value) {
    draft.value = ''
    return
  }
  if (!props.allowDuplicates && props.modelValue.includes(value)) {
    draft.value = ''
    return
  }
  emit('update:modelValue', [...props.modelValue, value])
  draft.value = ''
}

const removeTag = (index: number) => {
  if (props.disabled) return
  const next = [...props.modelValue]
  next.splice(index, 1)
  emit('update:modelValue', next)
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault()
    addDraft()
  } else if (e.key === 'Backspace' && draft.value === '' && props.modelValue.length > 0) {
    removeTag(props.modelValue.length - 1)
  }
}
</script>
