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
        :indeterminate-set="indeterminateSet"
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
import { toRef } from 'vue'
import BaseInput from './BaseInput.vue'
import BaseTreeNode, { type TreeNode } from './BaseTreeNode.vue'
import { useTreeState } from '@/composables/useTreeState'
import SearchIcon from '@/icons/SearchIcon.vue'

export type { TreeNode }

const props = withDefaults(
  defineProps<{
    nodes: TreeNode[]
    selectionMode?: 'none' | 'single' | 'multiple'
    selectedKeys?: string[]
    expandedKeys?: string[]
    propagateSelection?: boolean
    filterable?: boolean
    filterPlaceholder?: string
    showLines?: boolean
    className?: string
  }>(),
  {
    selectionMode: 'none',
    propagateSelection: true,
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

const {
  searchQuery,
  filteredNodes,
  effectiveExpandedSet,
  selectedSet,
  indeterminateSet,
  toggleExpand,
  toggleSelect,
  expandAll,
  collapseAll,
} = useTreeState<TreeNode>({
  nodes: toRef(props, 'nodes'),
  selectionMode: toRef(props, 'selectionMode'),
  selectedKeys: toRef(props, 'selectedKeys'),
  expandedKeys: toRef(props, 'expandedKeys'),
  propagateSelection: toRef(props, 'propagateSelection'),
  matchNode: (node, query) => node.label.toLowerCase().includes(query),
  onUpdateSelected: (keys) => emit('update:selectedKeys', keys),
  onUpdateExpanded: (keys) => emit('update:expandedKeys', keys),
  onNodeSelect: (node) => emit('node-select', node),
})

defineExpose({ expandAll, collapseAll })
</script>
