<template>
  <div :class="['flex flex-col gap-4 lg:flex-row lg:items-stretch', className]">
    <!-- Source List -->
    <BasePickListPanel
      side="source"
      :group="groupName"
      :header="sourceHeader"
      :items="filteredSource"
      :selected-keys="sourceSelectedKeys"
      :all-selected="allSourceSelected"
      :some-selected="someSourceSelected"
      :show-checkboxes="showCheckboxes"
      :show-reorder-controls="showReorderControls"
      :draggable="draggable"
      :filterable="filterable"
      :filter-value="sourceFilter"
      :filter-placeholder="sourceFilterPlaceholder"
      :list-height="listHeight"
      empty-text="No items available"
      :get-item-key="getItemKey"
      :get-fallback-label="getFallbackLabel"
      :get-item-classes="(item) => getItemClasses('source', item)"
      @update:filter-value="sourceFilter = $event"
      @update:items="onDndUpdate('source', $event)"
      @toggle-select-all="toggleSelectAll('source')"
      @reorder="reorder('source', $event)"
      @toggle-selection="(item, e) => toggleSelection('source', item, e)"
      @move-single="(item) => moveSingle('source', item)"
    >
      <template v-if="$slots['source-header']" #header>
        <slot name="source-header" />
      </template>
      <template #option="slotProps">
        <slot name="option" v-bind="slotProps" />
      </template>
    </BasePickListPanel>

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
    <BasePickListPanel
      side="target"
      :group="groupName"
      :header="targetHeader"
      :items="filteredTarget"
      :selected-keys="targetSelectedKeys"
      :all-selected="allTargetSelected"
      :some-selected="someTargetSelected"
      :show-checkboxes="showCheckboxes"
      :show-reorder-controls="showReorderControls"
      :draggable="draggable"
      :filterable="filterable"
      :filter-value="targetFilter"
      :filter-placeholder="targetFilterPlaceholder"
      :list-height="listHeight"
      empty-text="No items selected"
      :get-item-key="getItemKey"
      :get-fallback-label="getFallbackLabel"
      :get-item-classes="(item) => getItemClasses('target', item)"
      @update:filter-value="targetFilter = $event"
      @update:items="onDndUpdate('target', $event)"
      @toggle-select-all="toggleSelectAll('target')"
      @reorder="reorder('target', $event)"
      @toggle-selection="(item, e) => toggleSelection('target', item, e)"
      @move-single="(item) => moveSingle('target', item)"
    >
      <template v-if="$slots['target-header']" #header>
        <slot name="target-header" />
      </template>
      <template #option="slotProps">
        <slot name="option" v-bind="slotProps" />
      </template>
    </BasePickListPanel>
  </div>
</template>

<script setup lang="ts" generic="T extends Record<string, unknown>">
import { computed, ref, useId } from 'vue'
import BaseButton from './BaseButton.vue'
import BasePickListPanel from './BasePickListPanel.vue'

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

const groupName = `picklist-${useId()}`

const sourceSelectedKeys = ref<Set<string>>(new Set())
const targetSelectedKeys = ref<Set<string>>(new Set())
const sourceFilter = ref('')
const targetFilter = ref('')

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

const getItemClasses = (side: ListSide, item: T): string[] => {
  const key = getItemKey(item)
  const selected =
    side === 'source' ? sourceSelectedKeys.value.has(key) : targetSelectedKeys.value.has(key)

  return [
    'flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-all select-none',
    props.draggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
    selected
      ? 'border-brand-200 bg-brand-50/70 dark:border-brand-500/40 dark:bg-brand-500/15'
      : 'border-transparent hover:bg-gray-50 dark:hover:bg-white/[0.03]',
  ]
}

const onDndUpdate = (side: ListSide, nextVisible: T[]) => {
  const query = side === 'source' ? sourceFilter.value : targetFilter.value
  const currentFull = side === 'source' ? sourceList.value : targetList.value
  const otherFull = side === 'source' ? targetList.value : sourceList.value

  const hiddenInSide = query.trim() ? currentFull.filter((item) => !matchesFilter(item, query)) : []
  const updatedSide = [...nextVisible, ...hiddenInSide]
  const updatedSideKeys = new Set(updatedSide.map(getItemKey))
  const deduplicatedOther = otherFull.filter((item) => !updatedSideKeys.has(getItemKey(item)))

  if (side === 'source') {
    emit('update:modelValue', [updatedSide, deduplicatedOther])
  } else {
    emit('update:modelValue', [deduplicatedOther, updatedSide])
  }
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
</script>
