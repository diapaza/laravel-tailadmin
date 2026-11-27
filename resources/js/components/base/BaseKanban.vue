<template>
  <div :class="['grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4', className]">
    <div
      v-for="col in columns"
      :key="col.id"
      :class="[
        'flex flex-col rounded-xl border bg-gray-50/80 p-3 transition-colors dark:bg-gray-900/60',
        dragOverColumn === col.id
          ? 'border-brand-400 ring-2 ring-brand-500/15 dark:border-brand-500'
          : 'border-gray-200 dark:border-gray-800',
      ]"
      @dragover.prevent="dragOverColumn = col.id"
      @dragleave="dragOverColumn === col.id && (dragOverColumn = null)"
      @drop.prevent="onDrop(col.id)"
    >
      <!-- Column Header -->
      <div class="mb-3 flex items-center justify-between px-1">
        <div class="flex items-center gap-2">
          <span
            v-if="col.color"
            class="h-2.5 w-2.5 rounded-full"
            :style="{ backgroundColor: col.color }"
          />
          <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ col.title }}
          </h4>
        </div>
        <span
          class="rounded-full bg-gray-200/80 px-2 py-0.5 text-xs font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-400"
        >
          {{ col.items.length }}
        </span>
      </div>

      <!-- Cards -->
      <div class="flex-1 space-y-2.5 min-h-[140px]">
        <div
          v-for="card in col.items"
          :key="card.id"
          draggable="true"
          class="cursor-grab rounded-xl border border-gray-200 bg-white p-3.5 shadow-2xs transition-all hover:border-brand-300 active:cursor-grabbing dark:border-gray-800 dark:bg-gray-900 dark:hover:border-brand-700"
          @dragstart="onDragStart(col.id, card.id)"
          @dragend="onDragEnd"
        >
          <slot name="card" :card="card" :column-id="col.id">
            <p class="text-sm font-medium text-gray-800 dark:text-white/90">
              {{ card.title }}
            </p>
            <p v-if="card.description" class="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {{ card.description }}
            </p>
          </slot>
        </div>

        <div
          v-if="col.items.length === 0"
          class="flex h-24 items-center justify-center rounded-lg border border-dashed border-gray-300 text-xs text-gray-400 dark:border-gray-700 dark:text-gray-500"
        >
          Arrastra una tarjeta aquí
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends { id: string; title: string; description?: string }">
import { ref } from 'vue'

export interface KanbanColumn<TItem = { id: string; title: string; description?: string }> {
  id: string
  title: string
  color?: string
  items: TItem[]
}

const props = withDefaults(
  defineProps<{
    columns: KanbanColumn<T>[]
    className?: string
  }>(),
  {
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:columns', columns: KanbanColumn<T>[]): void
  (e: 'move', payload: { cardId: string; fromColumnId: string; toColumnId: string }): void
}>()

const dragging = ref<{ fromColumnId: string; cardId: string } | null>(null)
const dragOverColumn = ref<string | null>(null)

const onDragStart = (fromColumnId: string, cardId: string) => {
  dragging.value = { fromColumnId, cardId }
}

const onDrop = (toColumnId: string) => {
  if (!dragging.value) return
  const { fromColumnId, cardId } = dragging.value
  if (fromColumnId === toColumnId) {
    onDragEnd()
    return
  }

  const nextCols = props.columns.map((col) => ({ ...col, items: [...col.items] }))
  const fromCol = nextCols.find((c) => c.id === fromColumnId)
  const toCol = nextCols.find((c) => c.id === toColumnId)
  if (!fromCol || !toCol) {
    onDragEnd()
    return
  }

  const idx = fromCol.items.findIndex((i) => i.id === cardId)
  if (idx !== -1) {
    const [moved] = fromCol.items.splice(idx, 1)
    toCol.items.push(moved)
    emit('update:columns', nextCols)
    emit('move', { cardId, fromColumnId, toColumnId })
  }
  onDragEnd()
}

const onDragEnd = () => {
  dragging.value = null
  dragOverColumn.value = null
}
</script>
