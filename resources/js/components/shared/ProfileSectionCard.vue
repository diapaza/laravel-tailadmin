<template>
  <div :class="['rounded-2xl border border-gray-200 p-5 dark:border-gray-800 lg:p-6', className]">
    <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
      <div class="min-w-0 flex-1">
        <h4 class="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
          {{ title }}
        </h4>
        <slot />
      </div>

      <BaseButton
        v-if="editable"
        variant="outline"
        size="sm"
        class="shrink-0 rounded-full"
        @click="emit('edit')"
      >
        <EditIcon class="h-4 w-4 fill-current" />
        <span>{{ editLabel }}</span>
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import EditIcon from '@/icons/EditIcon.vue'

withDefaults(
  defineProps<{
    title: string
    editable?: boolean
    editLabel?: string
    className?: string
  }>(),
  {
    editable: true,
    editLabel: 'Edit',
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'edit'): void
}>()
</script>
