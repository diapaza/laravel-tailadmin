<template>
  <div :class="['grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4', className]">
    <BaseKanbanColumn
      v-for="col in columns"
      :key="col.id"
      :column-id="col.id"
      :title="col.title"
      :color="col.color"
      :group="groupName"
      :items="col.items"
      @update:items="onColumnItemsUpdate(col.id, $event)"
      @card-click="(card, colId) => emit('card-click', card, colId)"
    >
      <template v-if="$slots['column-actions']" #column-actions="slotProps">
        <slot name="column-actions" v-bind="slotProps" />
      </template>
      <template #card="slotProps">
        <slot name="card" v-bind="slotProps" />
      </template>
    </BaseKanbanColumn>
  </div>
</template>

<script setup lang="ts" generic="T extends { id: string; title: string; description?: string }">
import { useId } from 'vue'
import BaseKanbanColumn from './BaseKanbanColumn.vue'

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
  (e: 'card-click', card: T, columnId: string): void
}>()

const groupName = `kanban-${useId()}`

const onColumnItemsUpdate = (columnId: string, nextItems: T[]) => {
  const nextCols = props.columns.map((col) =>
    col.id === columnId ? { ...col, items: nextItems } : col,
  )
  emit('update:columns', nextCols)
}
</script>
