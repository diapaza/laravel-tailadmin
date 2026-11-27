<template>
  <div
    :class="[
      'flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-white transition-colors dark:bg-gray-900/50',
      isDragOverList
        ? 'border-brand-400 ring-2 ring-brand-500/15 dark:border-brand-500'
        : 'border-gray-200 dark:border-gray-800',
    ]"
    @dragover.prevent="emit('list-drag-over')"
    @dragleave="emit('list-drag-leave')"
    @drop.prevent="emit('list-drop')"
  >
    <!-- Header -->
    <div
      class="flex items-center justify-between gap-2 border-b border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-gray-800 dark:bg-white/[0.02]"
    >
      <div class="flex items-center gap-2.5">
        <button
          v-if="showCheckboxes"
          type="button"
          :aria-label="`Select all ${header}`"
          :class="[
            'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
            allSelected || someSelected
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900',
          ]"
          @click="emit('toggle-select-all')"
        >
          <CheckIcon v-if="allSelected" class="h-3 w-3 stroke-white" />
          <span v-else-if="someSelected" class="h-0.5 w-2 rounded-full bg-white" />
        </button>

        <slot name="header">
          <span class="text-sm font-semibold text-gray-800 dark:text-white/90">
            {{ header }}
          </span>
        </slot>

        <span
          :class="[
            'rounded-full px-2 py-0.5 text-[11px] font-semibold',
            side === 'target'
              ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
              : 'bg-gray-200/80 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
          ]"
        >
          {{ items.length }}
        </span>
      </div>

      <div v-if="showReorderControls" class="flex items-center gap-1">
        <button
          type="button"
          title="Move Up"
          :disabled="selectedKeys.size === 0"
          class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-200/70 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-35 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
          @click="emit('reorder', 'up')"
        >
          <ArrowUpIcon class="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          title="Move Down"
          :disabled="selectedKeys.size === 0"
          class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-200/70 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-35 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
          @click="emit('reorder', 'down')"
        >
          <ArrowDownIcon class="h-3.5 w-3.5" />
        </button>
      </div>
    </div>

    <!-- Filter -->
    <div v-if="filterable" class="border-b border-gray-100 p-2.5 dark:border-gray-800">
      <BaseInput
        :model-value="filterValue"
        type="text"
        :placeholder="filterPlaceholder"
        class-name="h-9 text-xs"
        @update:model-value="emit('update:filterValue', String($event))"
      >
        <template #prepend>
          <SearchIcon class="h-3.5 w-3.5 fill-gray-400" />
        </template>
      </BaseInput>
    </div>

    <!-- Items -->
    <ul
      role="listbox"
      aria-multiselectable="true"
      class="flex-1 space-y-1 overflow-y-auto p-2 custom-scrollbar"
      :style="{ height: listHeight }"
    >
      <li
        v-for="item in items"
        :key="getItemKey(item)"
        role="option"
        :aria-selected="selectedKeys.has(getItemKey(item))"
        :draggable="draggable"
        :class="getItemClasses(item)"
        @click="emit('toggle-selection', item, $event)"
        @dblclick="emit('move-single', item)"
        @dragstart="emit('drag-start', item, $event)"
        @dragend="emit('drag-end')"
        @dragover.prevent="emit('item-drag-over', item)"
        @drop.prevent.stop="emit('item-drop', item)"
      >
        <span
          v-if="showCheckboxes"
          :class="[
            'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
            selectedKeys.has(getItemKey(item))
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-gray-300 bg-transparent dark:border-gray-700',
          ]"
        >
          <CheckIcon v-if="selectedKeys.has(getItemKey(item))" class="h-3 w-3 stroke-white" />
        </span>

        <div class="min-w-0 flex-1">
          <slot
            name="option"
            :item="item"
            :selected="selectedKeys.has(getItemKey(item))"
            :list="side"
          >
            <span class="block truncate text-sm text-gray-800 dark:text-white/90">
              {{ getFallbackLabel(item) }}
            </span>
          </slot>
        </div>
      </li>

      <li
        v-if="items.length === 0"
        class="flex h-full min-h-[120px] items-center justify-center text-center text-theme-xs text-gray-400 dark:text-gray-500"
      >
        {{ emptyText }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import BaseInput from './BaseInput.vue'
import ArrowDownIcon from '@/icons/ArrowDownIcon.vue'
import ArrowUpIcon from '@/icons/ArrowUpIcon.vue'
import CheckIcon from '@/icons/CheckIcon.vue'
import SearchIcon from '@/icons/SearchIcon.vue'

defineProps<{
  side: 'source' | 'target'
  header: string
  items: T[]
  selectedKeys: Set<string>
  allSelected: boolean
  someSelected: boolean
  showCheckboxes: boolean
  showReorderControls: boolean
  draggable: boolean
  filterable: boolean
  filterValue: string
  filterPlaceholder: string
  listHeight: string
  emptyText: string
  isDragOverList: boolean
  getItemKey: (item: T) => string
  getFallbackLabel: (item: T) => string
  getItemClasses: (item: T) => string[]
}>()

const emit = defineEmits<{
  (e: 'toggle-select-all'): void
  (e: 'reorder', direction: 'up' | 'down'): void
  (e: 'update:filterValue', value: string): void
  (e: 'toggle-selection', item: T, event: MouseEvent): void
  (e: 'move-single', item: T): void
  (e: 'drag-start', item: T, event: DragEvent): void
  (e: 'drag-end'): void
  (e: 'list-drag-over'): void
  (e: 'list-drag-leave'): void
  (e: 'list-drop'): void
  (e: 'item-drag-over', item: T): void
  (e: 'item-drop', item: T): void
}>()
</script>
