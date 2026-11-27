<template>
  <div :class="['w-full', className]">
    <div v-if="filterable" class="mb-4 max-w-sm">
      <BaseInput v-model="searchQuery" type="text" :placeholder="filterPlaceholder">
        <template #prepend>
          <SearchIcon class="h-4 w-4 fill-gray-400" />
        </template>
      </BaseInput>
    </div>

    <div
      class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <div class="max-w-full overflow-x-auto custom-scrollbar">
        <table class="min-w-full">
          <thead>
            <tr class="border-b border-gray-200 dark:border-gray-700">
              <th
                v-for="col in columns"
                :key="col.key"
                :style="col.width ? { width: col.width } : undefined"
                :class="[
                  'px-5 py-3 font-medium text-gray-500 text-theme-xs dark:text-gray-400',
                  alignClass(col.align),
                ]"
              >
                {{ col.label }}
              </th>
            </tr>
          </thead>

          <tbody class="divide-y divide-gray-200 dark:divide-gray-700">
            <tr
              v-for="(row, rowIdx) in flatRows"
              :key="row.node.key"
              :class="[
                'border-t border-gray-100 transition-colors dark:border-gray-800',
                selectedSet.has(row.node.key)
                  ? 'bg-brand-50/70 dark:bg-brand-500/10'
                  : striped && rowIdx % 2 === 1
                    ? 'bg-gray-50/60 hover:bg-gray-100/70 dark:bg-white/[0.015] dark:hover:bg-white/[0.03]'
                    : 'hover:bg-gray-50 dark:hover:bg-white/[0.02]',
                selectionMode !== 'none' ? 'cursor-pointer' : '',
              ]"
              @click="onRowClick(row.node)"
            >
              <td
                v-for="(col, colIdx) in columns"
                :key="col.key"
                :class="[
                  'px-5 py-3.5 text-theme-sm text-gray-600 dark:text-gray-300',
                  alignClass(col.align),
                ]"
              >
                <!-- First column: indentation + toggle + checkbox + icon -->
                <div
                  v-if="colIdx === 0"
                  class="flex items-center gap-2"
                  :style="{ paddingLeft: `${row.depth * 22}px` }"
                >
                  <button
                    v-if="row.hasChildren"
                    type="button"
                    class="flex h-5 w-5 shrink-0 items-center justify-center rounded text-gray-400 transition-colors hover:bg-gray-200/70 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-gray-200"
                    :aria-label="row.isExpanded ? 'Collapse row' : 'Expand row'"
                    @click.stop="toggleExpand(row.node.key)"
                  >
                    <ChevronRightIcon
                      class="h-4 w-4 transition-transform duration-200"
                      :class="{ 'rotate-90': row.isExpanded }"
                    />
                  </button>
                  <span v-else class="inline-block h-5 w-5 shrink-0" />

                  <span
                    v-if="selectionMode === 'multiple'"
                    :class="[
                      'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                      selectedSet.has(row.node.key)
                        ? 'border-brand-500 bg-brand-500 text-white'
                        : 'border-gray-300 bg-transparent dark:border-gray-700',
                    ]"
                  >
                    <CheckIcon v-if="selectedSet.has(row.node.key)" class="h-3 w-3 stroke-white" />
                  </span>

                  <component
                    :is="row.node.icon"
                    v-if="row.node.icon"
                    class="h-4 w-4 shrink-0 text-gray-500 dark:text-gray-400"
                  />

                  <span class="font-medium text-gray-800 dark:text-white/90">
                    <slot
                      :name="`cell-${col.key}`"
                      :node="row.node"
                      :value="row.node.data[col.key]"
                      :depth="row.depth"
                    >
                      {{ row.node.data[col.key] }}
                    </slot>
                  </span>
                </div>

                <!-- Other columns -->
                <template v-else>
                  <slot
                    :name="`cell-${col.key}`"
                    :node="row.node"
                    :value="row.node.data[col.key]"
                    :depth="row.depth"
                  >
                    {{ row.node.data[col.key] }}
                  </slot>
                </template>
              </td>
            </tr>

            <tr v-if="flatRows.length === 0">
              <td
                :colspan="columns.length"
                class="px-5 py-8 text-center text-theme-sm text-gray-400 dark:text-gray-500"
              >
                No results found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'
import BaseInput from './BaseInput.vue'
import CheckIcon from '@/icons/CheckIcon.vue'
import ChevronRightIcon from '@/icons/ChevronRightIcon.vue'
import SearchIcon from '@/icons/SearchIcon.vue'

export interface TreeTableColumn {
  key: string
  label: string
  width?: string
  align?: 'left' | 'center' | 'right'
}

export interface TreeTableNode {
  key: string
  data: Record<string, unknown>
  icon?: Component
  children?: TreeTableNode[]
}

interface FlatTreeRow {
  node: TreeTableNode
  depth: number
  hasChildren: boolean
  isExpanded: boolean
}

const props = withDefaults(
  defineProps<{
    nodes: TreeTableNode[]
    columns: TreeTableColumn[]
    expandedKeys?: string[]
    selectionMode?: 'none' | 'single' | 'multiple'
    selectedKeys?: string[]
    filterable?: boolean
    filterPlaceholder?: string
    striped?: boolean
    className?: string
  }>(),
  {
    selectionMode: 'none',
    filterable: false,
    filterPlaceholder: 'Search...',
    striped: false,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:expandedKeys', keys: string[]): void
  (e: 'update:selectedKeys', keys: string[]): void
  (e: 'node-select', node: TreeTableNode): void
}>()

const searchQuery = ref('')
const internalExpanded = ref<string[]>(props.expandedKeys ? [...props.expandedKeys] : [])
const internalSelected = ref<string[]>(props.selectedKeys ? [...props.selectedKeys] : [])

watch(
  () => props.expandedKeys,
  (val) => {
    if (val !== undefined) internalExpanded.value = [...val]
  },
)

watch(
  () => props.selectedKeys,
  (val) => {
    if (val !== undefined) internalSelected.value = [...val]
  },
)

const expandedSet = computed(
  () => new Set(props.expandedKeys !== undefined ? props.expandedKeys : internalExpanded.value),
)
const selectedSet = computed(
  () => new Set(props.selectedKeys !== undefined ? props.selectedKeys : internalSelected.value),
)

const filterNodes = (
  list: TreeTableNode[],
  query: string,
  autoExpand: Set<string>,
): TreeTableNode[] => {
  const result: TreeTableNode[] = []
  for (const node of list) {
    const matchesSelf = Object.values(node.data).some((val) =>
      String(val ?? '')
        .toLowerCase()
        .includes(query),
    )
    const matchedChildren = node.children ? filterNodes(node.children, query, autoExpand) : []
    if (matchesSelf || matchedChildren.length > 0) {
      if (matchedChildren.length > 0) autoExpand.add(node.key)
      result.push({
        ...node,
        children: matchedChildren.length > 0 ? matchedChildren : node.children,
      })
    }
  }
  return result
}

const flatRows = computed<FlatTreeRow[]>(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const autoExpand = new Set<string>()
  const source = query ? filterNodes(props.nodes, query, autoExpand) : props.nodes
  const activeExpanded =
    autoExpand.size > 0 ? new Set([...expandedSet.value, ...autoExpand]) : expandedSet.value

  const rows: FlatTreeRow[] = []
  const walk = (list: TreeTableNode[], depth: number) => {
    for (const node of list) {
      const hasChildren = Boolean(node.children && node.children.length > 0)
      const isExpanded = activeExpanded.has(node.key)
      rows.push({ node, depth, hasChildren, isExpanded })
      if (hasChildren && isExpanded && node.children) {
        walk(node.children, depth + 1)
      }
    }
  }
  walk(source, 0)
  return rows
})

const alignClass = (align?: 'left' | 'center' | 'right') => {
  if (align === 'center') return 'text-center'
  if (align === 'right') return 'text-right'
  return 'text-left'
}

const toggleExpand = (key: string) => {
  const next = new Set(expandedSet.value)
  if (next.has(key)) {
    next.delete(key)
  } else {
    next.add(key)
  }
  const arr = Array.from(next)
  internalExpanded.value = arr
  emit('update:expandedKeys', arr)
}

const onRowClick = (node: TreeTableNode) => {
  if (props.selectionMode === 'none') return
  let next: string[]
  if (props.selectionMode === 'single') {
    next = selectedSet.value.has(node.key) ? [] : [node.key]
  } else {
    const set = new Set(selectedSet.value)
    if (set.has(node.key)) {
      set.delete(node.key)
    } else {
      set.add(node.key)
    }
    next = Array.from(set)
  }
  internalSelected.value = next
  emit('update:selectedKeys', next)
  emit('node-select', node)
}

const collectAllParentKeys = (list: TreeTableNode[], acc: string[] = []): string[] => {
  for (const node of list) {
    if (node.children && node.children.length > 0) {
      acc.push(node.key)
      collectAllParentKeys(node.children, acc)
    }
  }
  return acc
}

const expandAll = () => {
  const allKeys = collectAllParentKeys(props.nodes)
  internalExpanded.value = allKeys
  emit('update:expandedKeys', allKeys)
}

const collapseAll = () => {
  internalExpanded.value = []
  emit('update:expandedKeys', [])
}

defineExpose({ expandAll, collapseAll })
</script>
