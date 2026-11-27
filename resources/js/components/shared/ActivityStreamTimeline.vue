<template>
  <BaseCard :title="title" :description="description">
    <template #header>
      <div class="flex items-center gap-2">
        <span
          class="inline-flex items-center gap-1.5 text-theme-xs font-medium text-success-600 dark:text-success-400"
        >
          <span class="relative flex h-2 w-2">
            <span
              class="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-400 opacity-75"
            />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-success-500" />
          </span>
          Live
        </span>
        <BaseButton size="sm" variant="outline" @click="emit('simulate')">
          + Simulate Event
        </BaseButton>
      </div>
    </template>

    <BaseTimeline :events="events">
      <template #marker="{ event }">
        <div
          class="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white shadow-theme-xs dark:border-gray-900"
        >
          <img
            v-if="event.avatar"
            :src="event.avatar"
            :alt="String(event.meta?.user ?? event.title)"
            class="h-full w-full object-cover"
          />
          <span
            v-else
            class="flex h-full w-full items-center justify-center bg-brand-50 text-xs font-semibold text-brand-600 dark:bg-brand-500/20 dark:text-brand-300"
          >
            {{
              String(event.meta?.user ?? 'U')
                .slice(0, 2)
                .toUpperCase()
            }}
          </span>
        </div>
      </template>

      <template #content="{ event }">
        <div
          class="rounded-xl border border-gray-200 bg-gray-50/60 p-3.5 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-white/[0.02] dark:hover:bg-white/[0.04]"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="text-sm text-gray-700 dark:text-gray-300">
              <strong class="font-semibold text-gray-900 dark:text-white">
                {{ event.meta?.user }}
              </strong>
              {{ event.title }}
              <span
                v-if="event.meta?.target"
                class="font-medium text-brand-600 dark:text-brand-400"
              >
                {{ event.meta.target }}
              </span>
            </p>
            <div class="flex items-center gap-2">
              <BaseBadge v-if="event.badge" :color="badgeColor(event.color)" size="sm">
                {{ event.badge }}
              </BaseBadge>
              <span class="text-theme-xs text-gray-400 dark:text-gray-500">
                {{ event.date }}
              </span>
            </div>
          </div>

          <p
            v-if="event.description"
            class="mt-2 rounded-lg border border-gray-200/80 bg-white px-3 py-2 text-theme-xs text-gray-600 dark:border-gray-800 dark:bg-gray-900/70 dark:text-gray-400"
          >
            {{ event.description }}
          </p>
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
    title: 'Real-Time Activity Stream',
    description: 'Live workspace updates with user avatars and contextual payloads.',
  },
)

const emit = defineEmits<{
  (e: 'simulate'): void
}>()

const badgeColor = (
  color?: TimelineColor,
): 'primary' | 'success' | 'warning' | 'error' | 'info' | 'light' => {
  if (!color || color === 'gray') return 'light'
  return color
}
</script>
