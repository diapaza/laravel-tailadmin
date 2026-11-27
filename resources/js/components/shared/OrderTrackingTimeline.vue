<template>
  <BaseCard :title="title" :description="description">
    <BaseTimeline :events="events" align="alternate" marker-variant="icon">
      <template #content="{ event }">
        <div
          class="rounded-xl border border-gray-200 bg-white p-4 shadow-theme-xs dark:border-gray-800 dark:bg-gray-900/60"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
              {{ event.title }}
            </h4>
            <BaseBadge v-if="event.badge" :color="badgeColor(event.color)" size="sm">
              {{ event.badge }}
            </BaseBadge>
          </div>

          <p v-if="event.date" class="mt-1 text-theme-xs text-gray-400 dark:text-gray-500">
            {{ event.date }}
          </p>

          <p v-if="event.description" class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {{ event.description }}
          </p>

          <div v-if="event.meta?.actionLabel" class="mt-3 flex justify-end">
            <BaseButton size="sm" variant="outline" @click="emit('action', event)">
              {{ event.meta.actionLabel }}
            </BaseButton>
          </div>
        </div>
      </template>
    </BaseTimeline>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseTimeline, {
  type TimelineColor,
  type TimelineEvent,
} from '@/components/base/BaseTimeline.vue'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    events: TimelineEvent[]
  }>(),
  {
    title: 'Rich Event Cards & Styled Markers',
    description: 'Alternating timeline with icon markers, status badges, and contextual actions.',
  },
)

const emit = defineEmits<{
  (e: 'action', event: TimelineEvent): void
}>()

const badgeColor = (
  color?: TimelineColor,
): 'primary' | 'success' | 'warning' | 'error' | 'info' | 'light' => {
  if (!color || color === 'gray') return 'light'
  return color
}
</script>
