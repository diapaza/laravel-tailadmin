<template>
  <div :class="['flex flex-col gap-4 lg:flex-row lg:items-stretch', className]">
    <!-- Source List -->
    <div
      :class="[
        'flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-white transition-colors dark:bg-gray-900/50',
        dragOverList === 'source'
          ? 'border-brand-400 ring-2 ring-brand-500/15 dark:border-brand-500'
          : 'border-gray-200 dark:border-gray-800',
      ]"
      @dragover.prevent="onListDragOver('source')"
      @dragleave="onListDragLeave('source')"
      @drop.prevent="onListDrop('source')"
    >
      <!-- Source Header -->
      <div
        class="flex items-center justify-between gap-2 border-b border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-gray-800 dark:bg-white/[0.02]"
      >
        <div class="flex items-center gap-2.5">
          <button
            v-if="showCheckboxes"
            type="button"
            :aria-label="`Select all ${sourceHeader}`"
            :class="[
              'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
              allSourceSelected || someSourceSelected
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900',
            ]"
            @click="toggleSelectAll('source')"
          >
            <CheckIcon v-if="allSourceSelected" class="h-3 w-3 stroke-white" />
            <span v-else-if="someSourceSelected" class="h-0.5 w-2 rounded-full bg-white" />
          </button>

          <slot name="source-header">
            <span class="text-sm font-semibold text-gray-800 dark:text-white/90">
              {{ sourceHeader }}
            </span>
          </slot>
          <span
            class="rounded-full bg-gray-200/80 px-2 py-0.5 text-[11px] font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-400"
          >
            {{ filteredSource.length }}
          </span>
        </div>

        <div v-if="showReorderControls" class="flex items-center gap-1">
          <button
            type="button"
            title="Move Up"
            :disabled="sourceSelectedKeys.size === 0"
            class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-200/70 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-35 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
            @click="reorder('source', 'up')"
          >
            <ArrowUpIcon class="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Move Down"
            :disabled="sourceSelectedKeys.size === 0"
            class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-200/70 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-35 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
            @click="reorder('source', 'down')"
          >
            <ArrowDownIcon class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- Source Filter -->
      <div v-if="filterable" class="border-b border-gray-100 p-2.5 dark:border-gray-800">
        <BaseInput
          v-model="sourceFilter"
          type="text"
          :placeholder="sourceFilterPlaceholder"
          class-name="h-9 text-xs"
        >
          <template #prepend>
            <SearchIcon class="h-3.5 w-3.5 fill-gray-400" />
          </template>
        </BaseInput>
      </div>

      <!-- Source Items -->
      <ul
        role="listbox"
        aria-multiselectable="true"
        class="flex-1 space-y-1 overflow-y-auto p-2 custom-scrollbar"
        :style="{ height: listHeight }"
      >
        <li
          v-for="item in filteredSource"
          :key="getItemKey(item)"
          role="option"
          :aria-selected="sourceSelectedKeys.has(getItemKey(item))"
          :draggable="draggable"
          :class="getItemClasses('source', item)"
          @click="toggleSelection('source', item, $event)"
          @dblclick="moveSingle('source', item)"
          @dragstart="onDragStart('source', item, $event)"
          @dragend="onDragEnd"
          @dragover.prevent="onItemDragOver('source', item)"
          @drop.prevent.stop="onItemDrop('source', item)"
        >
          <span
            v-if="showCheckboxes"
            :class="[
              'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
              sourceSelectedKeys.has(getItemKey(item))
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-gray-300 bg-transparent dark:border-gray-700',
            ]"
          >
            <CheckIcon
              v-if="sourceSelectedKeys.has(getItemKey(item))"
              class="h-3 w-3 stroke-white"
            />
          </span>

          <div class="min-w-0 flex-1">
            <slot
              name="option"
              :item="item"
              :selected="sourceSelectedKeys.has(getItemKey(item))"
              list="source"
            >
              <span class="block truncate text-sm text-gray-800 dark:text-white/90">
                {{ getFallbackLabel(item) }}
              </span>
            </slot>
          </div>
        </li>

        <li
          v-if="filteredSource.length === 0"
          class="flex h-full min-h-[120px] items-center justify-center text-center text-theme-xs text-gray-400 dark:text-gray-500"
        >
          No items available
        </li>
      </ul>
    </div>

    <!-- Transfer Controls -->
    <div class="flex flex-row items-center justify-center gap-2 lg:flex-col">
      <BaseButton
        size="sm"
        variant="outline"
        title="Move selected to target"
        :disabled="sourceSelectedKeys.size === 0"
        class="min-w-10"
        @click="moveSelected('source')"
      >
        ›
      </BaseButton>
      <BaseButton
        size="sm"
        variant="outline"
        title="Move all to target"
        :disabled="filteredSource.length === 0"
        class="min-w-10"
        @click="moveAll('source')"
      >
        »
      </BaseButton>
      <BaseButton
        size="sm"
        variant="outline"
        title="Move selected to source"
        :disabled="targetSelectedKeys.size === 0"
        class="min-w-10"
        @click="moveSelected('target')"
      >
        ‹
      </BaseButton>
      <BaseButton
        size="sm"
        variant="outline"
        title="Move all to source"
        :disabled="filteredTarget.length === 0"
        class="min-w-10"
        @click="moveAll('target')"
      >
        «
      </BaseButton>
    </div>

    <!-- Target List -->
    <div
      :class="[
        'flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border bg-white transition-colors dark:bg-gray-900/50',
        dragOverList === 'target'
          ? 'border-brand-400 ring-2 ring-brand-500/15 dark:border-brand-500'
          : 'border-gray-200 dark:border-gray-800',
      ]"
      @dragover.prevent="onListDragOver('target')"
      @dragleave="onListDragLeave('target')"
      @drop.prevent="onListDrop('target')"
    >
      <!-- Target Header -->
      <div
        class="flex items-center justify-between gap-2 border-b border-gray-100 bg-gray-50/80 px-4 py-3 dark:border-gray-800 dark:bg-white/[0.02]"
      >
        <div class="flex items-center gap-2.5">
          <button
            v-if="showCheckboxes"
            type="button"
            :aria-label="`Select all ${targetHeader}`"
            :class="[
              'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
              allTargetSelected || someTargetSelected
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900',
            ]"
            @click="toggleSelectAll('target')"
          >
            <CheckIcon v-if="allTargetSelected" class="h-3 w-3 stroke-white" />
            <span v-else-if="someTargetSelected" class="h-0.5 w-2 rounded-full bg-white" />
          </button>

          <slot name="target-header">
            <span class="text-sm font-semibold text-gray-800 dark:text-white/90">
              {{ targetHeader }}
            </span>
          </slot>
          <span
            class="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
          >
            {{ filteredTarget.length }}
          </span>
        </div>

        <div v-if="showReorderControls" class="flex items-center gap-1">
          <button
            type="button"
            title="Move Up"
            :disabled="targetSelectedKeys.size === 0"
            class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-200/70 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-35 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
            @click="reorder('target', 'up')"
          >
            <ArrowUpIcon class="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Move Down"
            :disabled="targetSelectedKeys.size === 0"
            class="rounded-md p-1 text-gray-500 transition-colors hover:bg-gray-200/70 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-35 dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white"
            @click="reorder('target', 'down')"
          >
            <ArrowDownIcon class="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <!-- Target Filter -->
      <div v-if="filterable" class="border-b border-gray-100 p-2.5 dark:border-gray-800">
        <BaseInput
          v-model="targetFilter"
          type="text"
          :placeholder="targetFilterPlaceholder"
          class-name="h-9 text-xs"
        >
          <template #prepend>
            <SearchIcon class="h-3.5 w-3.5 fill-gray-400" />
          </template>
        </BaseInput>
      </div>

      <!-- Target Items -->
      <ul
        role="listbox"
        aria-multiselectable="true"
        class="flex-1 space-y-1 overflow-y-auto p-2 custom-scrollbar"
        :style="{ height: listHeight }"
      >
        <li
          v-for="item in filteredTarget"
          :key="getItemKey(item)"
          role="option"
          :aria-selected="targetSelectedKeys.has(getItemKey(item))"
          :draggable="draggable"
          :class="getItemClasses('target', item)"
          @click="toggleSelection('target', item, $event)"
          @dblclick="moveSingle('target', item)"
          @dragstart="onDragStart('target', item, $event)"
          @dragend="onDragEnd"
          @dragover.prevent="onItemDragOver('target', item)"
          @drop.prevent.stop="onItemDrop('target', item)"
        >
          <span
            v-if="showCheckboxes"
            :class="[
              'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
              targetSelectedKeys.has(getItemKey(item))
                ? 'border-brand-500 bg-brand-500 text-white'
                : 'border-gray-300 bg-transparent dark:border-gray-700',
            ]"
          >
            <CheckIcon
              v-if="targetSelectedKeys.has(getItemKey(item))"
              class="h-3 w-3 stroke-white"
            />
          </span>

          <div class="min-w-0 flex-1">
            <slot
              name="option"
              :item="item"
              :selected="targetSelectedKeys.has(getItemKey(item))"
              list="target"
            >
              <span class="block truncate text-sm text-gray-800 dark:text-white/90">
                {{ getFallbackLabel(item) }}
              </span>
            </slot>
          </div>
        </li>

        <li
          v-if="filteredTarget.length === 0"
          class="flex h-full min-h-[120px] items-center justify-center text-center text-theme-xs text-gray-400 dark:text-gray-500"
        >
          No items selected
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseInput from './BaseInput.vue'
import ArrowDownIcon from '@/icons/ArrowDownIcon.vue'
import ArrowUpIcon from '@/icons/ArrowUpIcon.vue'
import CheckIcon from '@/icons/CheckIcon.vue'
import SearchIcon from '@/icons/SearchIcon.vue'

type ListSide = 'source' | 'target'

const props = withDefaults(
  defineProps<{
    modelValue: [T[], T[]]
    dataKey?: string
    sourceHeader?: string
    targetHeader?: string
    showCheckboxes?: boolean
    showReorderControls?: boolean
    draggable?: boolean
    filterable?: boolean
    filterBy?: string
    sourceFilterPlaceholder?: string
    targetFilterPlaceholder?: string
    listHeight?: string
    className?: string
  }>(),
  {
    dataKey: 'id',
    sourceHeader: 'Available',
    targetHeader: 'Selected',
    showCheckboxes: false,
    showReorderControls: true,
    draggable: true,
    filterable: false,
    filterBy: 'name',
    sourceFilterPlaceholder: 'Filter available...',
    targetFilterPlaceholder: 'Filter selected...',
    listHeight: '300px',
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: [T[], T[]]): void
}>()

const sourceSelectedKeys = ref<Set<string>>(new Set())
const targetSelectedKeys = ref<Set<string>>(new Set())
const sourceFilter = ref('')
const targetFilter = ref('')

const dragState = ref<{ side: ListSide; key: string } | null>(null)
const dragOverList = ref<ListSide | null>(null)
const dragOverItemKey = ref<string | null>(null)

const sourceList = computed(() => props.modelValue[0] ?? [])
const targetList = computed(() => props.modelValue[1] ?? [])

const getItemKey = (item: T): string => String(item[props.dataKey] ?? JSON.stringify(item))

const getFallbackLabel = (item: T): string => {
  const firstField = props.filterBy.split(',')[0]?.trim() || 'name'
  return String(item[firstField] ?? item.name ?? item.label ?? getItemKey(item))
}

const matchesFilter = (item: T, query: string): boolean => {
  const clean = query.trim().toLowerCase()
  if (!clean) return true
  const fields = props.filterBy.split(',').map((f) => f.trim())
  return fields.some((field) =>
    String(item[field] ?? '')
      .toLowerCase()
      .includes(clean),
  )
}

const filteredSource = computed(() =>
  sourceList.value.filter((item) => matchesFilter(item, sourceFilter.value)),
)
const filteredTarget = computed(() =>
  targetList.value.filter((item) => matchesFilter(item, targetFilter.value)),
)

const allSourceSelected = computed(
  () =>
    filteredSource.value.length > 0 &&
    filteredSource.value.every((item) => sourceSelectedKeys.value.has(getItemKey(item))),
)
const someSourceSelected = computed(
  () =>
    !allSourceSelected.value &&
    filteredSource.value.some((item) => sourceSelectedKeys.value.has(getItemKey(item))),
)

const allTargetSelected = computed(
  () =>
    filteredTarget.value.length > 0 &&
    filteredTarget.value.every((item) => targetSelectedKeys.value.has(getItemKey(item))),
)
const someTargetSelected = computed(
  () =>
    !allTargetSelected.value &&
    filteredTarget.value.some((item) => targetSelectedKeys.value.has(getItemKey(item))),
)

const getItemClasses = (side: ListSide, item: T) => {
  const key = getItemKey(item)
  const selected =
    side === 'source' ? sourceSelectedKeys.value.has(key) : targetSelectedKeys.value.has(key)
  const isDropTarget = dragOverItemKey.value === key && dragState.value?.key !== key

  return [
    'flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-all select-none',
    props.draggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
    isDropTarget
      ? 'border-brand-500 bg-brand-50/70 dark:bg-brand-500/15'
      : selected
        ? 'border-brand-200 bg-brand-50/70 dark:border-brand-500/40 dark:bg-brand-500/15'
        : 'border-transparent hover:bg-gray-50 dark:hover:bg-white/[0.03]',
  ]
}

const toggleSelection = (side: ListSide, item: T, event: MouseEvent) => {
  const key = getItemKey(item)
  const targetSet = side === 'source' ? sourceSelectedKeys : targetSelectedKeys
  const otherSet = side === 'source' ? targetSelectedKeys : sourceSelectedKeys
  const next = new Set(targetSet.value)

  if (props.showCheckboxes || event.ctrlKey || event.metaKey) {
    if (next.has(key)) next.delete(key)
    else next.add(key)
  } else {
    if (next.size === 1 && next.has(key)) next.clear()
    else {
      next.clear()
      next.add(key)
    }
  }

  targetSet.value = next
  if (!props.showCheckboxes) {
    otherSet.value = new Set()
  }
}

const toggleSelectAll = (side: ListSide) => {
  const list = side === 'source' ? filteredSource.value : filteredTarget.value
  const targetSet = side === 'source' ? sourceSelectedKeys : targetSelectedKeys
  const allSelected = side === 'source' ? allSourceSelected.value : allTargetSelected.value

  const next = new Set(targetSet.value)
  if (allSelected) {
    for (const item of list) next.delete(getItemKey(item))
  } else {
    for (const item of list) next.add(getItemKey(item))
  }
  targetSet.value = next
}

const moveSelected = (from: ListSide) => {
  if (from === 'source') {
    const selected = sourceSelectedKeys.value
    const moving = sourceList.value.filter((i) => selected.has(getItemKey(i)))
    const remaining = sourceList.value.filter((i) => !selected.has(getItemKey(i)))
    sourceSelectedKeys.value = new Set()
    emit('update:modelValue', [remaining, [...targetList.value, ...moving]])
  } else {
    const selected = targetSelectedKeys.value
    const moving = targetList.value.filter((i) => selected.has(getItemKey(i)))
    const remaining = targetList.value.filter((i) => !selected.has(getItemKey(i)))
    targetSelectedKeys.value = new Set()
    emit('update:modelValue', [[...sourceList.value, ...moving], remaining])
  }
}

const moveAll = (from: ListSide) => {
  if (from === 'source') {
    const visibleKeys = new Set(filteredSource.value.map(getItemKey))
    const moving = sourceList.value.filter((i) => visibleKeys.has(getItemKey(i)))
    const remaining = sourceList.value.filter((i) => !visibleKeys.has(getItemKey(i)))
    sourceSelectedKeys.value = new Set()
    emit('update:modelValue', [remaining, [...targetList.value, ...moving]])
  } else {
    const visibleKeys = new Set(filteredTarget.value.map(getItemKey))
    const moving = targetList.value.filter((i) => visibleKeys.has(getItemKey(i)))
    const remaining = targetList.value.filter((i) => !visibleKeys.has(getItemKey(i)))
    targetSelectedKeys.value = new Set()
    emit('update:modelValue', [[...sourceList.value, ...moving], remaining])
  }
}

const moveSingle = (from: ListSide, item: T) => {
  const key = getItemKey(item)
  if (from === 'source') {
    const remaining = sourceList.value.filter((i) => getItemKey(i) !== key)
    sourceSelectedKeys.value.delete(key)
    emit('update:modelValue', [remaining, [...targetList.value, item]])
  } else {
    const remaining = targetList.value.filter((i) => getItemKey(i) !== key)
    targetSelectedKeys.value.delete(key)
    emit('update:modelValue', [[...sourceList.value, item], remaining])
  }
}

const reorder = (side: ListSide, direction: 'up' | 'down') => {
  const selected = side === 'source' ? sourceSelectedKeys.value : targetSelectedKeys.value
  const list = [...(side === 'source' ? sourceList.value : targetList.value)]

  if (direction === 'up') {
    for (let i = 1; i < list.length; i++) {
      if (selected.has(getItemKey(list[i])) && !selected.has(getItemKey(list[i - 1]))) {
        ;[list[i - 1], list[i]] = [list[i], list[i - 1]]
      }
    }
  } else {
    for (let i = list.length - 2; i >= 0; i--) {
      if (selected.has(getItemKey(list[i])) && !selected.has(getItemKey(list[i + 1]))) {
        ;[list[i + 1], list[i]] = [list[i], list[i + 1]]
      }
    }
  }

  emit(
    'update:modelValue',
    side === 'source' ? [list, [...targetList.value]] : [[...sourceList.value], list],
  )
}

// Drag & Drop
const onDragStart = (side: ListSide, item: T, event: DragEvent) => {
  if (!props.draggable) return
  const key = getItemKey(item)
  dragState.value = { side, key }
  event.dataTransfer?.setData('text/plain', key)
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
  }
}

const onListDragOver = (side: ListSide) => {
  if (!dragState.value) return
  dragOverList.value = side
}

const onListDragLeave = (side: ListSide) => {
  if (dragOverList.value === side) {
    dragOverList.value = null
  }
}

const onItemDragOver = (side: ListSide, item: T) => {
  if (!dragState.value) return
  dragOverList.value = side
  dragOverItemKey.value = getItemKey(item)
}

const onItemDrop = (targetSide: ListSide, dropTargetItem: T) => {
  if (!dragState.value) return
  const { side: fromSide, key: draggedKey } = dragState.value
  const dropKey = getItemKey(dropTargetItem)

  const nextSource = [...sourceList.value]
  const nextTarget = [...targetList.value]
  const fromArr = fromSide === 'source' ? nextSource : nextTarget
  const toArr = targetSide === 'source' ? nextSource : nextTarget

  const fromIdx = fromArr.findIndex((i) => getItemKey(i) === draggedKey)
  if (fromIdx === -1) {
    onDragEnd()
    return
  }

  const [moved] = fromArr.splice(fromIdx, 1)
  const dropIdx = toArr.findIndex((i) => getItemKey(i) === dropKey)
  if (dropIdx === -1) {
    toArr.push(moved)
  } else {
    toArr.splice(dropIdx, 0, moved)
  }

  if (fromSide !== targetSide) {
    sourceSelectedKeys.value.delete(draggedKey)
    targetSelectedKeys.value.delete(draggedKey)
  }

  emit('update:modelValue', [nextSource, nextTarget])
  onDragEnd()
}

const onListDrop = (targetSide: ListSide) => {
  if (!dragState.value) return
  const { side: fromSide, key: draggedKey } = dragState.value
  if (fromSide === targetSide) {
    onDragEnd()
    return
  }

  const nextSource = [...sourceList.value]
  const nextTarget = [...targetList.value]
  const fromArr = fromSide === 'source' ? nextSource : nextTarget
  const toArr = targetSide === 'source' ? nextSource : nextTarget

  const fromIdx = fromArr.findIndex((i) => getItemKey(i) === draggedKey)
  if (fromIdx !== -1) {
    const [moved] = fromArr.splice(fromIdx, 1)
    toArr.push(moved)
    sourceSelectedKeys.value.delete(draggedKey)
    targetSelectedKeys.value.delete(draggedKey)
    emit('update:modelValue', [nextSource, nextTarget])
  }
  onDragEnd()
}

const onDragEnd = () => {
  dragState.value = null
  dragOverList.value = null
  dragOverItemKey.value = null
}
</script>
