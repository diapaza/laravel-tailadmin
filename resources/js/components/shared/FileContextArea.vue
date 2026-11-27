<template>
  <div>
    <ul
      class="divide-y divide-gray-100 rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800"
    >
      <li
        v-for="file in files"
        :key="file.id"
        :class="[
          'flex cursor-context-menu items-center justify-between gap-4 px-4 py-3 transition-colors first:rounded-t-xl last:rounded-b-xl',
          selectedFile?.id === file.id
            ? 'bg-brand-50/70 dark:bg-brand-500/10'
            : 'hover:bg-gray-50 dark:hover:bg-white/[0.03]',
        ]"
        @contextmenu.prevent="openForFile(file, $event)"
      >
        <div class="flex min-w-0 items-center gap-3">
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
          >
            <FolderIcon v-if="file.kind === 'folder'" class="h-5 w-5" />
            <DocsIcon v-else class="h-5 w-5" />
          </div>
          <div class="min-w-0">
            <p class="truncate text-sm font-medium text-gray-800 dark:text-white/90">
              {{ file.name }}
            </p>
            <p class="text-theme-xs text-gray-500 dark:text-gray-400">
              {{ file.size }} · Updated {{ file.updatedAt }}
            </p>
          </div>
        </div>

        <BaseBadge :color="file.badgeColor" size="sm">
          {{ file.tag }}
        </BaseBadge>
      </li>
    </ul>

    <BaseContextMenu ref="contextMenuRef" :items="menuItems" @hide="selectedFile = null" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseContextMenu, { type ContextMenuItem } from '@/components/base/BaseContextMenu.vue'
import {
  ArchiveIcon,
  DocsIcon,
  EditIcon,
  EyeIcon,
  FolderIcon,
  MailIcon,
  PaperclipIcon,
  SendIcon,
  StaredIcon,
  TrashIcon,
  UserGroupIcon,
} from '@/icons'

export interface ContextFileItem {
  id: string
  name: string
  kind: 'file' | 'folder'
  size: string
  updatedAt: string
  tag: string
  badgeColor: 'primary' | 'success' | 'warning' | 'info'
}

defineProps<{
  files: ContextFileItem[]
}>()

const emit = defineEmits<{
  (e: 'action', payload: { action: string; file: ContextFileItem }): void
}>()

const contextMenuRef = ref<InstanceType<typeof BaseContextMenu> | null>(null)
const selectedFile = ref<ContextFileItem | null>(null)

const triggerAction = (action: string) => {
  if (!selectedFile.value) return
  emit('action', { action, file: selectedFile.value })
}

const menuItems = computed<ContextMenuItem[]>(() => [
  {
    label: 'Open',
    icon: EyeIcon,
    shortcut: 'Enter',
    command: () => triggerAction('Open'),
  },
  {
    label: 'Rename',
    icon: EditIcon,
    shortcut: 'F2',
    command: () => triggerAction('Rename'),
  },
  {
    label: 'Share',
    icon: SendIcon,
    items: [
      {
        label: 'Send via Email',
        icon: MailIcon,
        command: () => triggerAction('Share via Email'),
      },
      {
        label: 'Copy Link',
        icon: PaperclipIcon,
        shortcut: '⌘L',
        command: () => triggerAction('Copy Link'),
      },
      {
        label: 'Manage Access',
        icon: UserGroupIcon,
        command: () => triggerAction('Manage Access'),
      },
    ],
  },
  {
    label: 'Add to Favorites',
    icon: StaredIcon,
    command: () => triggerAction('Add to Favorites'),
  },
  {
    label: 'Archive',
    icon: ArchiveIcon,
    command: () => triggerAction('Archive'),
  },
  { separator: true },
  {
    label: 'Delete',
    icon: TrashIcon,
    shortcut: 'Del',
    danger: true,
    command: () => triggerAction('Delete'),
  },
])

const openForFile = (file: ContextFileItem, event: MouseEvent) => {
  selectedFile.value = file
  contextMenuRef.value?.show(event)
}
</script>
