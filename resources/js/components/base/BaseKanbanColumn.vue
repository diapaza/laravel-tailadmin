<template>
  <div
    class="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50/90 shadow-2xs dark:border-gray-800 dark:bg-gray-900/50"
  >
    <!-- Top Accent Bar -->
    <div class="h-1 w-full" :style="{ backgroundColor: color || '#465FFF' }" />

    <div class="flex flex-1 flex-col p-3.5">
      <!-- Column Header -->
      <div class="mb-3.5 flex items-center justify-between gap-2 px-0.5">
        <div class="flex min-w-0 items-center gap-2">
          <span
            v-if="color"
            class="h-2.5 w-2.5 shrink-0 rounded-full ring-4 ring-white dark:ring-gray-900"
            :style="{ backgroundColor: color }"
          />
          <h4 class="truncate text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ title }}
          </h4>
          <span
            class="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gray-200/80 px-1.5 text-[11px] font-semibold tabular-nums text-gray-600 dark:bg-gray-800 dark:text-gray-300"
          >
            {{ localItems.length }}
          </span>
        </div>

        <slot name="column-actions" :column-id="columnId" />
      </div>

      <!-- Cards Container (FormKit DnD) -->
      <div ref="listRef" class="flex-1 space-y-3 min-h-[160px]">
        <div
          v-for="card in localItems"
          :key="card.id"
          data-kanban-card="true"
          class="group cursor-grab rounded-xl border border-gray-200/90 bg-white p-3.5 shadow-2xs transition-all duration-150 hover:border-brand-300 hover:shadow-theme-sm active:cursor-grabbing dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-700"
          @click="emit('card-click', card, columnId)"
        >
          <slot name="card" :card="card" :column-id="columnId">
            <p class="text-sm font-medium text-gray-800 dark:text-white/90">
              {{ card.title }}
            </p>
            <p v-if="card.description" class="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {{ card.description }}
            </p>
          </slot>
        </div>

        <div
          v-if="localItems.length === 0"
          class="flex h-28 flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-gray-300/90 bg-white/50 text-xs text-gray-400 dark:border-gray-700/80 dark:bg-white/[0.01] dark:text-gray-500"
        >
          <Inbox class="h-4 w-4 opacity-70" />
          <span>Arrastra una tarjeta aquí</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends { id: string; title: string; description?: string }">
import { ref, watch, type Ref } from 'vue'
import { Inbox } from '@lucide/vue'
import { animations } from '@formkit/drag-and-drop'
import { dragAndDrop } from '@formkit/drag-and-drop/vue'

const props = defineProps<{
  columnId: string
  title: string
  color?: string
  group: string
  items: T[]
}>()

const emit = defineEmits<{
  (e: 'update:items', items: T[]): void
  (e: 'card-click', card: T, columnId: string): void
}>()

const listRef = ref<HTMLElement | undefined>(undefined)
const localItems = ref([...props.items]) as Ref<T[]>
let syncingFromProp = false

watch(
  () => props.items,
  (next) => {
    const currentIds = (localItems.value ?? []).map((i) => i.id).join(',')
    const nextIds = next.map((i) => i.id).join(',')
    if (currentIds !== nextIds) {
      syncingFromProp = true
      localItems.value = [...next]
      syncingFromProp = false
    }
  },
)

dragAndDrop({
  parent: listRef,
  values: localItems,
  group: props.group,
  plugins: [animations()],
  draggable: (el) => el.hasAttribute('data-kanban-card'),
  dragPlaceholderClass: 'opacity-40',
})

watch(
  localItems,
  (next) => {
    if (syncingFromProp || !next) return
    emit('update:items', [...next])
  },
  { deep: false },
)
</script>
