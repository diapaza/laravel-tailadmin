<template>
  <div class="space-y-6">
    <!-- Basic TreeTable -->
    <ComponentCard title="Basic">
      <BaseTreeTable
        v-model:expanded-keys="basicExpanded"
        :nodes="basicNodes"
        :columns="fileColumns"
      />
    </ComponentCard>

    <!-- With Icons & Custom Status Badges -->
    <ComponentCard title="With Icons & Custom Cells">
      <BaseTreeTable v-model:expanded-keys="iconExpanded" :nodes="iconNodes" :columns="iconColumns">
        <template #cell-status="{ value }">
          <BaseBadge :color="badgeColor(String(value))" size="sm">
            {{ value }}
          </BaseBadge>
        </template>
      </BaseTreeTable>
    </ComponentCard>

    <!-- Shared Composition Example -->
    <OrganizationTreeTable :nodes="orgNodes" :columns="orgColumns" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseTreeTable, {
  type TreeTableColumn,
  type TreeTableNode,
} from '@/components/base/BaseTreeTable.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import OrganizationTreeTable from '@/components/shared/OrganizationTreeTable.vue'
import { DocsIcon, FolderIcon, PageIcon, SettingsIcon, UserGroupIcon } from '@/icons'

const basicExpanded = ref<string[]>(['0', '0-0'])
const iconExpanded = ref<string[]>(['0', '0-0'])

const fileColumns: TreeTableColumn[] = [
  { key: 'name', label: 'Name' },
  { key: 'size', label: 'Size', width: '140px' },
  { key: 'type', label: 'Type', width: '160px' },
]

const basicNodes: TreeTableNode[] = [
  {
    key: '0',
    data: { name: 'Applications', size: '100 MB', type: 'Folder' },
    children: [
      {
        key: '0-0',
        data: { name: 'Vue', size: '25 MB', type: 'Folder' },
        children: [
          { key: '0-0-0', data: { name: 'app.ts', size: '12 KB', type: 'TypeScript' } },
          { key: '0-0-1', data: { name: 'router.ts', size: '8 KB', type: 'TypeScript' } },
        ],
      },
      { key: '0-1', data: { name: 'Laravel', size: '75 MB', type: 'Folder' } },
    ],
  },
  {
    key: '1',
    data: { name: 'Documents', size: '48 MB', type: 'Folder' },
    children: [
      { key: '1-0', data: { name: 'Architecture.pdf', size: '14 MB', type: 'PDF' } },
      { key: '1-1', data: { name: 'Roadmap.xlsx', size: '34 MB', type: 'Spreadsheet' } },
    ],
  },
]

const iconColumns: TreeTableColumn[] = [
  { key: 'name', label: 'Resource' },
  { key: 'size', label: 'Size', width: '130px' },
  { key: 'status', label: 'Status', width: '140px' },
]

const iconNodes: TreeTableNode[] = [
  {
    key: '0',
    icon: FolderIcon,
    data: { name: 'Design System', size: '64 MB', status: 'Synced' },
    children: [
      {
        key: '0-0',
        icon: FolderIcon,
        data: { name: 'Components', size: '42 MB', status: 'Synced' },
        children: [
          {
            key: '0-0-0',
            icon: PageIcon,
            data: { name: 'BaseTree.vue', size: '4.2 KB', status: 'Synced' },
          },
          {
            key: '0-0-1',
            icon: PageIcon,
            data: { name: 'BaseTreeTable.vue', size: '6.8 KB', status: 'Updated' },
          },
        ],
      },
      {
        key: '0-1',
        icon: SettingsIcon,
        data: { name: 'tokens.css', size: '22 MB', status: 'Pending' },
      },
    ],
  },
  {
    key: '1',
    icon: FolderIcon,
    data: { name: 'Documentation', size: '12 MB', status: 'Synced' },
    children: [
      { key: '1-0', icon: DocsIcon, data: { name: 'README.md', size: '18 KB', status: 'Synced' } },
    ],
  },
]

const orgColumns: TreeTableColumn[] = [
  { key: 'name', label: 'Department / Team' },
  { key: 'lead', label: 'Lead' },
  { key: 'members', label: 'Members', width: '110px', align: 'center' },
  { key: 'budget', label: 'Budget', width: '130px', align: 'right' },
  { key: 'status', label: 'Status', width: '120px' },
]

const orgNodes: TreeTableNode[] = [
  {
    key: 'eng',
    icon: FolderIcon,
    data: {
      name: 'Engineering',
      lead: 'Elena Rostova',
      members: 28,
      budget: '$420,000',
      status: 'Active',
    },
    children: [
      {
        key: 'eng-fe',
        icon: UserGroupIcon,
        data: {
          name: 'Frontend SPA',
          lead: 'Carlos Mendez',
          members: 12,
          budget: '$180,000',
          status: 'Hiring',
        },
      },
      {
        key: 'eng-be',
        icon: UserGroupIcon,
        data: {
          name: 'Backend API',
          lead: 'Sofia Kim',
          members: 16,
          budget: '$240,000',
          status: 'Active',
        },
      },
    ],
  },
  {
    key: 'prod',
    icon: FolderIcon,
    data: {
      name: 'Product & Design',
      lead: 'Marcus Vance',
      members: 11,
      budget: '$195,000',
      status: 'Active',
    },
    children: [
      {
        key: 'prod-ux',
        icon: UserGroupIcon,
        data: {
          name: 'UI/UX Systems',
          lead: 'Lucia Vega',
          members: 6,
          budget: '$110,000',
          status: 'Review',
        },
      },
      {
        key: 'prod-pm',
        icon: UserGroupIcon,
        data: {
          name: 'Product Management',
          lead: 'Daniel Park',
          members: 5,
          budget: '$85,000',
          status: 'Active',
        },
      },
    ],
  },
]

const badgeColor = (status: string): 'success' | 'info' | 'warning' | 'light' => {
  if (status === 'Synced') return 'success'
  if (status === 'Updated') return 'info'
  if (status === 'Pending') return 'warning'
  return 'light'
}
</script>
