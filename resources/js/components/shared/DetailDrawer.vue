<template>
  <BaseDrawer
    :is-open="isOpen"
    :title="title"
    :subtitle="subtitle"
    :position="position"
    :size="size"
    @update:is-open="emit('update:isOpen', $event)"
    @close="emit('close')"
  >
    <slot />
    <template #footer>
      <BaseButton variant="outline" @click="emit('update:isOpen', false)">
        {{ cancelText }}
      </BaseButton>
      <BaseButton v-if="confirmText" variant="primary" @click="emit('confirm')">
        {{ confirmText }}
      </BaseButton>
    </template>
  </BaseDrawer>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseDrawer, { type DrawerPosition, type DrawerSize } from '@/components/base/BaseDrawer.vue'

withDefaults(
  defineProps<{
    isOpen: boolean
    title: string
    subtitle?: string
    position?: DrawerPosition
    size?: DrawerSize
    cancelText?: string
    confirmText?: string
  }>(),
  {
    subtitle: '',
    position: 'right',
    size: 'md',
    cancelText: 'Cerrar',
    confirmText: '',
  },
)

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
  (e: 'confirm'): void
  (e: 'close'): void
}>()
</script>
