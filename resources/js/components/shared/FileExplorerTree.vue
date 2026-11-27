<template>
  <BaseCard :title="title" :description="description">
    <template #header>
      <div class="flex items-center gap-2">
        <BaseButton size="sm" variant="outline" @click="treeRef?.expandAll()">
          Expand All
        </BaseButton>
        <BaseButton size="sm" variant="outline" @click="treeRef?.collapseAll()">
          Collapse All
        </BaseButton>
      </div>
    </template>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <BaseTree
          ref="treeRef"
          v-model:selected-keys="selectedKeys"
          v-model:expanded-keys="expandedKeys"
          :nodes="nodes"
          selection-mode="single"
          filterable
          show-lines
          filter-placeholder="Filter project files..."
          @node-select="selectedNode = $event"
        />
      </div>

      <div
        class="rounded-xl border border-gray-200 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-white/[0.02]"
      >
        <p class="text-theme-xs font-semibold uppercase tracking-wide text-gray-400">
          Selected Item
        </p>
        <div v-if="selectedNode" class="mt-3 space-y-2">
          <div class="flex items-center gap-2">
            <component
              :is="selectedNode.icon"
              v-if="selectedNode.icon"
              class="h-4 w-4 text-brand-500"
            />
            <span class="text-sm font-semibold text-gray-800 dark:text-white/90">
              {{ selectedNode.label }}
            </span>
          </div>
          <p class="text-theme-xs text-gray-500 dark:text-gray-400">
            Key: <code class="text-brand-500">{{ selectedNode.key }}</code>
          </p>
          <BaseBadge v-if="selectedNode.badge" color="primary" size="sm">
            {{ selectedNode.badge }}
          </BaseBadge>
        </div>
        <p v-else class="mt-3 text-sm text-gray-500 dark:text-gray-400">
          Click any node in the tree to inspect its details.
        </p>
      </div>
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseTree, { type TreeNode } from '@/components/base/BaseTree.vue'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    nodes: TreeNode[]
  }>(),
  {
    title: 'Project File Explorer',
    description: 'Shared component composing BaseCard + BaseTree with live filter and controls.',
  },
)

const treeRef = ref<InstanceType<typeof BaseTree> | null>(null)
const selectedKeys = ref<string[]>([])
const expandedKeys = ref<string[]>(['src', 'src-components'])
const selectedNode = ref<TreeNode | null>(null)
</script>
