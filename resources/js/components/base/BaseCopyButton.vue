<template>
  <BaseButton
    :size="size"
    :variant="copied ? 'primary' : variant"
    :class-name="className"
    @click="copy"
  >
    <span class="inline-flex items-center gap-1.5">
      <CheckIcon v-if="copied" class="h-3.5 w-3.5 stroke-current" />
      <span>{{ copied ? copiedLabel : label }}</span>
    </span>
  </BaseButton>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from './BaseButton.vue'
import CheckIcon from '@/icons/CheckIcon.vue'

const props = withDefaults(
  defineProps<{
    text: string
    label?: string
    copiedLabel?: string
    size?: 'sm' | 'md'
    variant?: 'primary' | 'outline' | 'danger'
    timeoutMs?: number
    className?: string
  }>(),
  {
    label: 'Copiar',
    copiedLabel: 'Copiado',
    size: 'sm',
    variant: 'outline',
    timeoutMs: 1800,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'copied', text: string): void
}>()

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const copy = async () => {
  try {
    await navigator.clipboard.writeText(props.text)
    copied.value = true
    emit('copied', props.text)
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      copied.value = false
    }, props.timeoutMs)
  } catch {
    copied.value = false
  }
}
</script>
