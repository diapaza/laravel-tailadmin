<template>
  <li
    role="treeitem"
    :aria-expanded="hasChildren ? isExpanded : undefined"
    :aria-selected="isSelected"
  >
    <div :class="rowClasses" :style="{ paddingLeft: `${depth * 20 + 8}px` }" @click="onRowClick">
      <!-- Expand / Collapse Toggle -->
      <button
        v-if="hasChildren"
        type="button"
        class="flex h-5 w-5 shrink-0 items-center justify-center rounded text-gray-400 transition-colors hover:bg-gray-200/70 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-gray-200"
        :aria-label="isExpanded ? 'Collapse' : 'Expand'"
        @click.stop="emit('toggle-expand', node.key)"
      >
        <ChevronRightIcon
          class="h-4 w-4 transition-transform duration-200"
          :class="{ 'rotate-90': isExpanded }"
        />
      </button>
      <span v-else class="inline-block h-5 w-5 shrink-0" />

      <!-- Checkbox for multiple selection -->
      <span
        v-if="selectionMode === 'multiple'"
        :class="[
          'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
          isSelected || isIndeterminate
            ? 'border-brand-500 bg-brand-500 text-white'
            : 'border-gray-300 bg-transparent dark:border-gray-700',
        ]"
      >
        <CheckIcon v-if="isSelected" class="h-3 w-3 stroke-white" />
        <span v-else-if="isIndeterminate" class="h-0.5 w-2 rounded-full bg-white" />
      </span>

      <!-- Node Icon -->
      <component
        :is="node.icon"
        v-if="node.icon"
        class="h-4 w-4 shrink-0"
        :class="
          isSelected ? 'text-brand-500 dark:text-brand-400' : 'text-gray-500 dark:text-gray-400'
        "
      />

      <!-- Node Label -->
      <span class="min-w-0 flex-1 truncate text-theme-sm">
        <slot name="node" :node="node" :expanded="isExpanded" :selected="isSelected">
          {{ node.label }}
        </slot>
      </span>

      <!-- Optional Badge -->
      <span
        v-if="node.badge !== undefined"
        class="ml-auto shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400"
      >
        {{ node.badge }}
      </span>
    </div>

    <!-- Children -->
    <ul
      v-if="hasChildren && isExpanded"
      role="group"
      :class="[
        'space-y-0.5',
        showLines ? 'relative ml-[18px] border-l border-gray-200 dark:border-gray-800' : '',
      ]"
    >
      <BaseTreeNode
        v-for="child in node.children"
        :key="child.key"
        :node="child"
        :depth="showLines ? 0 : depth + 1"
        :expanded-set="expandedSet"
        :selected-set="selectedSet"
        :indeterminate-set="indeterminateSet"
        :selection-mode="selectionMode"
        :show-lines="showLines"
        @toggle-expand="emit('toggle-expand', $event)"
        @toggle-select="emit('toggle-select', $event)"
      >
        <template #node="slotProps">
          <slot name="node" v-bind="slotProps" />
        </template>
      </BaseTreeNode>
    </ul>
  </li>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import CheckIcon from '@/icons/CheckIcon.vue'
import ChevronRightIcon from '@/icons/ChevronRightIcon.vue'

defineOptions({ name: 'BaseTreeNode' })

export interface TreeNode {
  key: string
  label: string
  icon?: Component
  badge?: string | number
  disabled?: boolean
  children?: TreeNode[]
  data?: Record<string, unknown>
}

const props = defineProps<{
  node: TreeNode
  depth: number
  expandedSet: Set<string>
  selectedSet: Set<string>
  indeterminateSet: Set<string>
  selectionMode: 'none' | 'single' | 'multiple'
  showLines: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle-expand', key: string): void
  (e: 'toggle-select', node: TreeNode): void
}>()

defineSlots<{
  node?: (props: { node: TreeNode; expanded: boolean; selected: boolean }) => unknown
}>()

const hasChildren = computed(() => Boolean(props.node.children && props.node.children.length > 0))
const isExpanded = computed(() => props.expandedSet.has(props.node.key))
const isSelected = computed(() => props.selectedSet.has(props.node.key))
const isIndeterminate = computed(() => props.indeterminateSet.has(props.node.key))

const rowClasses = computed(() => [
  'flex items-center gap-2 rounded-lg py-1.5 pr-3 transition-colors select-none',
  props.node.disabled
    ? 'cursor-not-allowed opacity-45 text-gray-400 dark:text-gray-600'
    : isSelected.value
      ? 'cursor-pointer bg-brand-50 font-medium text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
      : 'cursor-pointer text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5',
])

const onRowClick = () => {
  if (props.node.disabled) return
  if (props.selectionMode !== 'none') {
    emit('toggle-select', props.node)
  } else if (hasChildren.value) {
    emit('toggle-expand', props.node.key)
  }
}
</script>
