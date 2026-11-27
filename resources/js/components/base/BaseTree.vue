<template>
  <div :class="['w-full', className]">
    <div v-if="filterable" class="mb-3">
      <BaseInput v-model="searchQuery" type="text" :placeholder="filterPlaceholder">
        <template #prepend>
          <SearchIcon class="h-4 w-4 fill-gray-400" />
        </template>
      </BaseInput>
    </div>

    <ul
      v-if="filteredNodes.length > 0"
      role="tree"
      :aria-multiselectable="selectionMode === 'multiple' || undefined"
      class="space-y-0.5"
    >
      <BaseTreeNode
        v-for="node in filteredNodes"
        :key="node.key"
        :node="node"
        :depth="0"
        :expanded-set="effectiveExpandedSet"
        :selected-set="selectedSet"
        :selection-mode="selectionMode"
        :show-lines="showLines"
        @toggle-expand="toggleExpand"
        @toggle-select="toggleSelect"
      >
        <template #node="slotProps">
          <slot name="node" v-bind="slotProps" />
        </template>
      </BaseTreeNode>
    </ul>

    <p v-else class="py-6 text-center text-sm text-gray-400 dark:text-gray-500">
      No matching items found.
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseInput from './BaseInput.vue'
import BaseTreeNode, { type TreeNode } from './BaseTreeNode.vue'
import SearchIcon from '@/icons/SearchIcon.vue'

export type { TreeNode }

const props = withDefaults(
  defineProps<{
    nodes: TreeNode[]
    selectionMode?: 'none' | 'single' | 'multiple'
    selectedKeys?: string[]
    expandedKeys?: string[]
    filterable?: boolean
    filterPlaceholder?: string
    showLines?: boolean
    className?: string
  }>(),
  {
    selectionMode: 'none',
    filterable: false,
    filterPlaceholder: 'Search nodes...',
    showLines: false,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:selectedKeys', keys: string[]): void
  (e: 'update:expandedKeys', keys: string[]): void
  (e: 'node-select', node: TreeNode): void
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

const filterTree = (list: TreeNode[], query: string, autoExpand: Set<string>): TreeNode[] => {
  const result: TreeNode[] = []
  for (const node of list) {
    const matchesSelf = node.label.toLowerCase().includes(query)
    const matchedChildren = node.children ? filterTree(node.children, query, autoExpand) : []
    if (matchesSelf || matchedChildren.length > 0) {
      if (matchedChildren.length > 0) {
        autoExpand.add(node.key)
      }
      result.push({
        ...node,
        children: matchedChildren.length > 0 ? matchedChildren : node.children,
      })
    }
  }
  return result
}

const filterResult = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) {
    return { nodes: props.nodes, autoExpand: new Set<string>() }
  }
  const autoExpand = new Set<string>()
  return { nodes: filterTree(props.nodes, query, autoExpand), autoExpand }
})

const filteredNodes = computed(() => filterResult.value.nodes)

const effectiveExpandedSet = computed(() => {
  if (filterResult.value.autoExpand.size === 0) return expandedSet.value
  return new Set([...expandedSet.value, ...filterResult.value.autoExpand])
})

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

const toggleSelect = (node: TreeNode) => {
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

const collectAllParentKeys = (list: TreeNode[], acc: string[] = []): string[] => {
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
