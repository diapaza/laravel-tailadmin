<template>
  <BaseCard :title="title" :description="description">
    <template v-if="actionLabel" #header>
      <BaseButton variant="outline" size="sm" @click="emit('action')">
        {{ actionLabel }}
      </BaseButton>
    </template>

    <div class="space-y-5">
      <div class="flex items-baseline justify-between">
        <span class="text-sm text-gray-500 dark:text-gray-400">Used space</span>
        <span class="text-sm font-semibold text-gray-800 dark:text-white/90">
          {{ usedLabel }} / {{ capacityLabel }}
        </span>
      </div>

      <BaseMeterGroup :items="items" :max="max" size="md" :show-labels="false" />

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div
          v-for="item in items"
          :key="item.label"
          class="rounded-xl border border-gray-200 bg-gray-50/70 p-3 dark:border-gray-800 dark:bg-white/[0.02]"
        >
          <div class="flex items-center gap-2">
            <component
              :is="item.icon"
              v-if="item.icon"
              class="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400"
            />
            <span class="truncate text-theme-xs font-medium text-gray-500 dark:text-gray-400">
              {{ item.label }}
            </span>
          </div>
          <p class="mt-1.5 text-base font-semibold text-gray-800 dark:text-white/90">
            {{ item.value }}%
          </p>
        </div>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseMeterGroup, { type MeterItem } from '@/components/base/BaseMeterGroup.vue'

withDefaults(
  defineProps<{
    title: string
    description?: string
    items: MeterItem[]
    max?: number
    usedLabel: string
    capacityLabel: string
    actionLabel?: string
  }>(),
  {
    description: '',
    max: 100,
    actionLabel: '',
  },
)

const emit = defineEmits<{
  (e: 'action'): void
}>()
</script>
