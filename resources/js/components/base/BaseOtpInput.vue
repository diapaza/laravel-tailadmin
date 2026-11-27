<template>
  <div :class="['inline-flex items-center gap-2', className]">
    <template v-for="index in length" :key="index">
      <input
        :ref="(el) => setInputRef(el as HTMLInputElement | null, index - 1)"
        :type="mask ? 'password' : 'text'"
        :inputmode="type === 'numeric' ? 'numeric' : 'text'"
        :autocomplete="index === 1 ? 'one-time-code' : 'off'"
        maxlength="1"
        :disabled="disabled"
        :value="digits[index - 1] ?? ''"
        :aria-label="`Digit ${index} of ${length}`"
        :class="getBoxClasses(index - 1)"
        @input="onInput(index - 1, $event)"
        @keydown="onKeyDown(index - 1, $event)"
        @paste="onPaste($event)"
        @focus="($event.target as HTMLInputElement).select()"
      />
      <span
        v-if="separatorAfter && index === separatorAfter && index < length"
        class="px-0.5 text-base font-semibold text-gray-400 dark:text-gray-500"
        aria-hidden="true"
      >
        —
      </span>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    length?: number
    type?: 'numeric' | 'alphanumeric'
    mask?: boolean
    disabled?: boolean
    state?: 'default' | 'error' | 'success'
    separatorAfter?: number
    autoFocus?: boolean
    className?: string
  }>(),
  {
    modelValue: '',
    length: 6,
    type: 'numeric',
    mask: false,
    disabled: false,
    state: 'default',
    autoFocus: false,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'complete', value: string): void
}>()

const inputRefs = ref<Array<HTMLInputElement | null>>([])

const setInputRef = (el: HTMLInputElement | null, idx: number) => {
  inputRefs.value[idx] = el
}

const sanitize = (raw: string) =>
  props.type === 'numeric' ? raw.replace(/\D/g, '') : raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()

const digits = computed(() => {
  const clean = sanitize(props.modelValue).slice(0, props.length)
  return Array.from({ length: props.length }, (_, i) => clean[i] ?? '')
})

const stateClasses = {
  default:
    'border-gray-300 focus:border-brand-400 focus:ring-brand-500/15 dark:border-gray-700 dark:focus:border-brand-500',
  error: 'border-error-400 focus:border-error-500 focus:ring-error-500/15 dark:border-error-500/70',
  success:
    'border-success-400 focus:border-success-500 focus:ring-success-500/15 dark:border-success-500/70',
}

const getBoxClasses = (idx: number) => [
  'h-12 w-11 rounded-lg border bg-transparent text-center text-base font-semibold text-gray-800 shadow-theme-xs transition-all focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 sm:w-12',
  stateClasses[props.state],
  digits.value[idx] && props.state === 'default' ? 'border-brand-300 dark:border-brand-700' : '',
  props.disabled ? 'cursor-not-allowed opacity-50' : '',
]

const focusIndex = (idx: number) => {
  const clamped = Math.min(Math.max(idx, 0), props.length - 1)
  inputRefs.value[clamped]?.focus()
}

const emitValue = (nextDigits: string[]) => {
  const joined = nextDigits.join('')
  emit('update:modelValue', joined)
  if (joined.length === props.length) {
    emit('complete', joined)
  }
}

const onInput = (idx: number, event: Event) => {
  const target = event.target as HTMLInputElement
  const clean = sanitize(target.value)
  const next = [...digits.value]

  if (!clean) {
    next[idx] = ''
    emitValue(next)
    return
  }

  const char = clean[clean.length - 1]
  next[idx] = char
  target.value = char
  emitValue(next)

  if (idx < props.length - 1) {
    focusIndex(idx + 1)
  }
}

const onKeyDown = (idx: number, event: KeyboardEvent) => {
  if (event.key === 'Backspace') {
    event.preventDefault()
    const next = [...digits.value]
    if (next[idx]) {
      next[idx] = ''
      emitValue(next)
    } else if (idx > 0) {
      next[idx - 1] = ''
      emitValue(next)
      focusIndex(idx - 1)
    }
  } else if (event.key === 'ArrowLeft' && idx > 0) {
    event.preventDefault()
    focusIndex(idx - 1)
  } else if (event.key === 'ArrowRight' && idx < props.length - 1) {
    event.preventDefault()
    focusIndex(idx + 1)
  }
}

const onPaste = (event: ClipboardEvent) => {
  event.preventDefault()
  const pasted = sanitize(event.clipboardData?.getData('text') ?? '').slice(0, props.length)
  if (!pasted) return
  const next = Array.from({ length: props.length }, (_, i) => pasted[i] ?? '')
  emitValue(next)
  focusIndex(Math.min(pasted.length, props.length - 1))
}

onMounted(() => {
  if (props.autoFocus) {
    focusIndex(0)
  }
})
</script>
