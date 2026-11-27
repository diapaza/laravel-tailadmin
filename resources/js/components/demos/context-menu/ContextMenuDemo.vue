<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <!-- Basic ContextMenu -->
      <ComponentCard title="Basic">
        <BaseContextMenu :items="basicItems">
          <div
            class="flex h-44 cursor-context-menu flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/80 p-6 text-center transition-colors hover:border-brand-400 dark:border-gray-700 dark:bg-white/[0.02] dark:hover:border-brand-500"
          >
            <p class="text-sm font-medium text-gray-800 dark:text-white/90">
              Right-click anywhere in this area
            </p>
            <p class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
              Opens a basic context menu with icons, shortcuts, and destructive action
            </p>
          </div>
        </BaseContextMenu>
      </ComponentCard>

      <!-- Nested Submenus -->
      <ComponentCard title="Submenus">
        <BaseContextMenu :items="submenuItems">
          <div
            class="flex h-44 cursor-context-menu flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-50/80 p-6 text-center transition-colors hover:border-brand-400 dark:border-gray-700 dark:bg-white/[0.02] dark:hover:border-brand-500"
          >
            <p class="text-sm font-medium text-gray-800 dark:text-white/90">
              Right-click to open nested submenus
            </p>
            <p class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
              Hover over items with arrows (Share, Export, View) to expand nested menus
            </p>
          </div>
        </BaseContextMenu>
      </ComponentCard>
    </div>

    <!-- Shared Composition Example -->
    <ComponentCard title="File List with Shared ContextMenu">
      <p class="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Right-click any row below to trigger actions scoped to that specific item using a single
        shared <code class="text-brand-500">BaseContextMenu</code> instance.
      </p>
      <FileContextArea :files="demoFiles" @action="handleFileAction" />
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { toast } from 'vue-sonner'
import BaseContextMenu, { type ContextMenuItem } from '@/components/base/BaseContextMenu.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import FileContextArea, { type ContextFileItem } from '@/components/shared/FileContextArea.vue'
import {
  ArchiveIcon,
  DocsIcon,
  EditIcon,
  EyeIcon,
  MailIcon,
  PaperclipIcon,
  RefreshIcon,
  SendIcon,
  SettingsIcon,
  StaredIcon,
  TrashIcon,
  UserGroupIcon,
} from '@/icons'

const basicItems: ContextMenuItem[] = [
  {
    label: 'View Details',
    icon: EyeIcon,
    shortcut: '⌘O',
    command: () => toast.info('Viewing item details'),
  },
  {
    label: 'Rename',
    icon: EditIcon,
    shortcut: 'F2',
    command: () => toast.info('Rename mode activated'),
  },
  {
    label: 'Reload',
    icon: RefreshIcon,
    shortcut: '⌘R',
    command: () => toast.success('Content reloaded'),
  },
  {
    label: 'Disabled Action',
    icon: SettingsIcon,
    disabled: true,
  },
  { separator: true },
  {
    label: 'Delete',
    icon: TrashIcon,
    shortcut: 'Del',
    danger: true,
    command: () => toast.error('Item deleted'),
  },
]

const submenuItems: ContextMenuItem[] = [
  {
    label: 'Share',
    icon: SendIcon,
    items: [
      {
        label: 'Email',
        icon: MailIcon,
        command: () => toast.info('Shared via Email'),
      },
      {
        label: 'Copy Link',
        icon: PaperclipIcon,
        shortcut: '⌘L',
        command: () => toast.success('Link copied to clipboard'),
      },
      {
        label: 'Team Workspace',
        icon: UserGroupIcon,
        command: () => toast.info('Shared with Team Workspace'),
      },
    ],
  },
  {
    label: 'Export',
    icon: DocsIcon,
    items: [
      {
        label: 'PDF Document',
        command: () => toast.success('Exporting as PDF...'),
      },
      {
        label: 'Spreadsheet',
        items: [
          {
            label: 'CSV (.csv)',
            command: () => toast.success('Exporting as CSV...'),
          },
          {
            label: 'Excel (.xlsx)',
            command: () => toast.success('Exporting as Excel...'),
          },
        ],
      },
    ],
  },
  {
    label: 'View',
    icon: EyeIcon,
    items: [
      {
        label: 'Compact Mode',
        command: () => toast.info('Switched to Compact Mode'),
      },
      {
        label: 'Comfortable Mode',
        command: () => toast.info('Switched to Comfortable Mode'),
      },
    ],
  },
  {
    label: 'Star Item',
    icon: StaredIcon,
    command: () => toast.success('Added to starred'),
  },
  { separator: true },
  {
    label: 'Archive',
    icon: ArchiveIcon,
    command: () => toast.warning('Item archived'),
  },
  {
    label: 'Delete',
    icon: TrashIcon,
    danger: true,
    command: () => toast.error('Item deleted'),
  },
]

const demoFiles: ContextFileItem[] = [
  {
    id: '1',
    name: 'Q4-Financial-Report.pdf',
    kind: 'file',
    size: '2.4 MB',
    updatedAt: '2 hours ago',
    tag: 'Finance',
    badgeColor: 'primary',
  },
  {
    id: '2',
    name: 'Design-System-Assets',
    kind: 'folder',
    size: '148 MB',
    updatedAt: 'Yesterday',
    tag: 'Design',
    badgeColor: 'info',
  },
  {
    id: '3',
    name: 'Release-Notes-v2.4.md',
    kind: 'file',
    size: '42 KB',
    updatedAt: '3 days ago',
    tag: 'Approved',
    badgeColor: 'success',
  },
  {
    id: '4',
    name: 'Pending-Invoices-2026',
    kind: 'folder',
    size: '18.6 MB',
    updatedAt: 'Last week',
    tag: 'Review',
    badgeColor: 'warning',
  },
]

const handleFileAction = ({ action, file }: { action: string; file: ContextFileItem }) => {
  if (action === 'Delete') {
    toast.error(`${action}: ${file.name}`)
    return
  }
  toast.success(`${action}: ${file.name}`)
}
</script>
