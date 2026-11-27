<template>
  <!-- Horizontal Layout -->
  <ol
    v-if="layout === 'horizontal'"
    :class="['flex w-full flex-col gap-6 md:flex-row md:gap-0', className]"
  >
    <li
      v-for="(event, index) in events"
      :key="event.id ?? index"
      class="relative flex flex-1 flex-col md:items-center md:text-center"
    >
      <div class="flex items-center md:w-full">
        <!-- Left connector -->
        <div
          :class="[
            'hidden h-0.5 flex-1 md:block',
            index === 0 ? 'bg-transparent' : 'bg-gray-200 dark:bg-gray-800',
          ]"
        />

        <!-- Marker -->
        <div class="relative z-10 shrink-0">
          <slot name="marker" :event="event" :index="index">
            <span :class="getMarkerClasses(event)">
              <component
                :is="event.icon"
                v-if="event.icon && markerVariant === 'icon'"
                class="h-4 w-4"
              />
            </span>
          </slot>
        </div>

        <!-- Right connector -->
        <div
          :class="[
            'hidden h-0.5 flex-1 md:block',
            index === events.length - 1 ? 'bg-transparent' : 'bg-gray-200 dark:bg-gray-800',
          ]"
        />
      </div>

      <div class="mt-3 md:px-3">
        <slot name="content" :event="event" :index="index">
          <p v-if="event.date" class="text-theme-xs font-medium text-gray-400 dark:text-gray-500">
            {{ event.date }}
          </p>
          <h4 class="mt-0.5 text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ event.title }}
          </h4>
          <p v-if="event.description" class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
            {{ event.description }}
          </p>
        </slot>
      </div>
    </li>
  </ol>

  <!-- Vertical Layout -->
  <ol v-else :class="['relative space-y-0', className]">
    <li v-for="(event, index) in events" :key="event.id ?? index" :class="getRowClasses(index)">
      <!-- Opposite Side (for right / alternate or when #opposite slot is provided) -->
      <div
        v-if="showOpposite"
        :class="[
          'hidden md:block md:flex-1',
          isRightSide(index)
            ? 'md:order-3 md:pl-6 md:text-left'
            : 'md:order-1 md:pr-6 md:text-right',
        ]"
      >
        <slot name="opposite" :event="event" :index="index">
          <span
            v-if="event.date"
            class="inline-block pt-0.5 text-theme-xs font-medium text-gray-400 dark:text-gray-500"
          >
            {{ event.date }}
          </span>
        </slot>
      </div>

      <!-- Center / Left Marker + Connector -->
      <div
        :class="[
          'relative flex flex-col items-center self-stretch',
          showOpposite ? 'md:order-2' : '',
        ]"
      >
        <div class="relative z-10 flex shrink-0 items-center justify-center">
          <slot name="marker" :event="event" :index="index">
            <span :class="getMarkerClasses(event)">
              <component
                :is="event.icon"
                v-if="event.icon && markerVariant === 'icon'"
                class="h-4 w-4"
              />
            </span>
          </slot>
        </div>

        <div
          v-if="index < events.length - 1"
          class="my-1 w-0.5 flex-1 bg-gray-200 dark:bg-gray-800"
        />
      </div>

      <!-- Content Side -->
      <div
        :class="[
          'min-w-0 flex-1 pb-6',
          index === events.length - 1 ? 'pb-0' : '',
          showOpposite
            ? isRightSide(index)
              ? 'pl-4 md:order-1 md:pl-0 md:pr-6 md:text-right'
              : 'pl-4 md:order-3 md:pl-6 md:text-left'
            : 'pl-4',
        ]"
      >
        <slot name="content" :event="event" :index="index">
          <p
            v-if="event.date && (!showOpposite || true)"
            :class="[
              'text-theme-xs font-medium text-gray-400 dark:text-gray-500',
              showOpposite ? 'md:hidden' : '',
            ]"
          >
            {{ event.date }}
          </p>
          <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ event.title }}
          </h4>
          <p v-if="event.subtitle" class="text-theme-xs text-gray-400 dark:text-gray-500">
            {{ event.subtitle }}
          </p>
          <p v-if="event.description" class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ event.description }}
          </p>
        </slot>
      </div>
    </li>
  </ol>
</template>

<script setup lang="ts">
import { computed, useSlots, type Component } from 'vue'

export type TimelineColor = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'gray'

export interface TimelineEvent {
  id?: string | number
  title: string
  description?: string
  date?: string
  subtitle?: string
  color?: TimelineColor
  icon?: Component
  badge?: string
  avatar?: string
  meta?: Record<string, unknown>
}

const props = withDefaults(
  defineProps<{
    events: TimelineEvent[]
    align?: 'left' | 'right' | 'alternate'
    layout?: 'vertical' | 'horizontal'
    markerVariant?: 'dot' | 'ring' | 'icon'
    className?: string
  }>(),
  {
    align: 'left',
    layout: 'vertical',
    markerVariant: 'dot',
    className: '',
  },
)

const slots = useSlots()

const showOpposite = computed(
  () => props.align === 'alternate' || props.align === 'right' || Boolean(slots.opposite),
)

const isRightSide = (index: number) => {
  if (props.align === 'right') return true
  if (props.align === 'alternate') return index % 2 === 1
  return false
}

const getRowClasses = (_index: number) => 'relative flex items-start'

const dotColors: Record<TimelineColor, string> = {
  primary: 'bg-brand-500',
  success: 'bg-success-500',
  warning: 'bg-warning-500',
  error: 'bg-error-500',
  info: 'bg-blue-light-500',
  gray: 'bg-gray-400',
}

const ringColors: Record<TimelineColor, string> = {
  primary: 'border-brand-500 bg-brand-50 dark:bg-brand-500/20',
  success: 'border-success-500 bg-success-50 dark:bg-success-500/20',
  warning: 'border-warning-500 bg-warning-50 dark:bg-warning-500/20',
  error: 'border-error-500 bg-error-50 dark:bg-error-500/20',
  info: 'border-blue-light-500 bg-blue-light-50 dark:bg-blue-light-500/20',
  gray: 'border-gray-400 bg-gray-100 dark:bg-gray-800',
}

const iconColors: Record<TimelineColor, string> = {
  primary: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
  success: 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400',
  warning: 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400',
  error: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400',
  info: 'bg-blue-light-50 text-blue-light-600 dark:bg-blue-light-500/15 dark:text-blue-light-400',
  gray: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
}

const getMarkerClasses = (event: TimelineEvent) => {
  const color = event.color ?? 'primary'
  if (props.markerVariant === 'icon') {
    return [
      'flex h-9 w-9 items-center justify-center rounded-full shadow-theme-xs',
      iconColors[color],
    ]
  }
  if (props.markerVariant === 'ring') {
    return ['mt-1 block h-3.5 w-3.5 rounded-full border-2', ringColors[color]]
  }
  return ['mt-1.5 block h-2.5 w-2.5 rounded-full', dotColors[color]]
}
</script>
