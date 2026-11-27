<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <!-- Basic Tree -->
      <ComponentCard title="Basic">
        <BaseTree v-model:expanded-keys="basicExpanded" :nodes="basicNodes" />
      </ComponentCard>

      <!-- With Icons & Guide Lines -->
      <ComponentCard title="With Icons & Guide Lines">
        <BaseTree v-model:expanded-keys="iconExpanded" :nodes="iconNodes" show-lines />
      </ComponentCard>

      <!-- Multiple Selection & Filter -->
      <ComponentCard title="Multiple Selection & Filter">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span class="text-theme-xs text-gray-500 dark:text-gray-400">
            Selected:
            <strong class="text-gray-800 dark:text-white/90">{{ multiSelected.length }}</strong>
          </span>
          <div class="flex gap-2">
            <BaseButton size="sm" variant="outline" @click="multiTreeRef?.expandAll()">
              Expand
            </BaseButton>
            <BaseButton size="sm" variant="outline" @click="multiTreeRef?.collapseAll()">
              Collapse
            </BaseButton>
          </div>
        </div>
        <BaseTree
          ref="multiTreeRef"
          v-model:selected-keys="multiSelected"
          v-model:expanded-keys="multiExpanded"
          :nodes="iconNodes"
          selection-mode="multiple"
          filterable
        />
      </ComponentCard>

      <!-- Single Selection with Disabled Node -->
      <ComponentCard title="Single Selection & Disabled Nodes">
        <BaseTree
          v-model:selected-keys="singleSelected"
          v-model:expanded-keys="singleExpanded"
          :nodes="disabledDemoNodes"
          selection-mode="single"
        />
      </ComponentCard>
    </div>

    <!-- Shared Composition Example -->
    <FileExplorerTree :nodes="projectNodes" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseTree, { type TreeNode } from '@/components/base/BaseTree.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import FileExplorerTree from '@/components/shared/FileExplorerTree.vue'
import { DocsIcon, FolderIcon, PageIcon, SettingsIcon } from '@/icons'

const basicExpanded = ref<string[]>(['docs', 'docs-work'])
const iconExpanded = ref<string[]>(['docs', 'docs-work'])
const multiExpanded = ref<string[]>(['docs'])
const singleExpanded = ref<string[]>(['envs'])

const multiSelected = ref<string[]>(['docs-work-1'])
const singleSelected = ref<string[]>(['env-staging'])
const multiTreeRef = ref<InstanceType<typeof BaseTree> | null>(null)

const basicNodes: TreeNode[] = [
  {
    key: 'docs',
    label: 'Documents',
    children: [
      {
        key: 'docs-work',
        label: 'Work',
        children: [
          { key: 'docs-work-1', label: 'Expenses.doc' },
          { key: 'docs-work-2', label: 'Resume.pdf' },
        ],
      },
      {
        key: 'docs-home',
        label: 'Home',
        children: [{ key: 'docs-home-1', label: 'Invoices.xlsx' }],
      },
    ],
  },
  {
    key: 'events',
    label: 'Events',
    children: [
      { key: 'events-1', label: 'Meeting Notes' },
      { key: 'events-2', label: 'Product Launch' },
    ],
  },
]

const iconNodes: TreeNode[] = [
  {
    key: 'docs',
    label: 'Documents',
    icon: FolderIcon,
    badge: 3,
    children: [
      {
        key: 'docs-work',
        label: 'Work',
        icon: FolderIcon,
        children: [
          { key: 'docs-work-1', label: 'Expenses.doc', icon: DocsIcon },
          { key: 'docs-work-2', label: 'Resume.pdf', icon: PageIcon },
        ],
      },
      {
        key: 'docs-home',
        label: 'Home',
        icon: FolderIcon,
        children: [{ key: 'docs-home-1', label: 'Invoices.xlsx', icon: DocsIcon }],
      },
    ],
  },
  {
    key: 'config',
    label: 'Configuration',
    icon: FolderIcon,
    children: [
      { key: 'config-1', label: 'app.config.ts', icon: SettingsIcon },
      { key: 'config-2', label: 'theme.tokens.css', icon: SettingsIcon },
    ],
  },
]

const disabledDemoNodes: TreeNode[] = [
  {
    key: 'envs',
    label: 'Environments',
    icon: FolderIcon,
    children: [
      { key: 'env-dev', label: 'Development', icon: SettingsIcon, badge: 'Local' },
      { key: 'env-staging', label: 'Staging', icon: SettingsIcon, badge: 'Active' },
      { key: 'env-prod', label: 'Production (Locked)', icon: SettingsIcon, disabled: true },
    ],
  },
]

const projectNodes: TreeNode[] = [
  {
    key: 'src',
    label: 'resources/js',
    icon: FolderIcon,
    children: [
      {
        key: 'src-components',
        label: 'components',
        icon: FolderIcon,
        badge: 'base',
        children: [
          { key: 'src-tree', label: 'BaseTree.vue', icon: PageIcon },
          { key: 'src-treetable', label: 'BaseTreeTable.vue', icon: PageIcon },
          { key: 'src-tabs', label: 'BaseTabs.vue', icon: PageIcon },
        ],
      },
      {
        key: 'src-views',
        label: 'views/UiElements',
        icon: FolderIcon,
        children: [
          { key: 'src-v-tree', label: 'Tree.vue', icon: DocsIcon },
          { key: 'src-v-tt', label: 'TreeTable.vue', icon: DocsIcon },
        ],
      },
      { key: 'src-app', label: 'app.ts', icon: SettingsIcon },
    ],
  },
]
</script>
