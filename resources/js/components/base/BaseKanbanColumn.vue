<template>
  <div
    class="flex flex-col rounded-xl border border-gray-200 bg-gray-50/80 p-3 dark:border-gray-800 dark:bg-gray-900/60"
  >
    <!-- Column Header -->
    <div class="mb-3 flex items-center justify-between px-1">
      <div class="flex items-center gap-2">
        <span v-if="color" class="h-2.5 w-2.5 rounded-full" :style="{ backgroundColor: color }" />
        <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
          {{ title }}
        </h4>
      </div>
      <span
        class="rounded-full bg-gray-200/80 px-2 py-0.5 text-xs font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-400"
      >
        {{ localItems.length }}
      </span>
    </div>

    <!-- Cards Container (FormKit DnD) -->
    <div ref="listRef" class="flex-1 space-y-2.5 min-h-[140px]">
      <div
        v-for="card in localItems"
        :key="card.id"
        data-kanban-card="true"
        class="cursor-grab rounded-xl border border-gray-200 bg-white p-3.5 shadow-2xs transition-colors hover:border-brand-300 active:cursor-grabbing dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-700"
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
        class="flex h-24 items-center justify-center rounded-lg border border-dashed border-gray-300 text-xs text-gray-400 dark:border-gray-700 dark:text-gray-500"
      >
        Arrastra una tarjeta aquí
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends { id: string; title: string; description?: string }">
import { ref, watch, type Ref } from 'vue'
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
