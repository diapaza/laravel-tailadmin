<template>
  <BaseCard
    title="Role Permissions Assignment"
    description="Shared component composing BaseCard + BasePickList with checkboxes, filter, and drag-and-drop."
  >
    <template #header>
      <div class="flex items-center gap-2">
        <BaseButton size="sm" variant="outline" @click="reset"> Reset </BaseButton>
        <BaseButton size="sm" variant="primary" @click="save"> Save Permissions </BaseButton>
      </div>
    </template>

    <BasePickList
      v-model="permissionLists"
      source-header="Available Permissions"
      target-header="Assigned to Admin"
      show-checkboxes
      filterable
      filter-by="name,module"
      source-filter-placeholder="Filter permissions..."
      target-filter-placeholder="Filter assigned..."
    >
      <template #option="{ item }">
        <div class="flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="truncate text-sm font-medium text-gray-800 dark:text-white/90">
              {{ item.name }}
            </p>
            <p class="truncate text-theme-xs text-gray-500 dark:text-gray-400">
              {{ item.description }}
            </p>
          </div>
          <BaseBadge :color="moduleColor(String(item.module))" size="sm">
            {{ item.module }}
          </BaseBadge>
        </div>
      </template>
    </BasePickList>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BasePickList from '@/components/base/BasePickList.vue'

interface PermissionItem extends Record<string, unknown> {
  id: string
  name: string
  module: string
  description: string
}

const initialAvailable: PermissionItem[] = [
  {
    id: 'p1',
    name: 'users.create',
    module: 'Users',
    description: 'Invite and create new accounts',
  },
  { id: 'p2', name: 'users.delete', module: 'Users', description: 'Remove inactive user accounts' },
  { id: 'p3', name: 'billing.refund', module: 'Billing', description: 'Issue customer refunds' },
  {
    id: 'p4',
    name: 'reports.export',
    module: 'Analytics',
    description: 'Export CSV and PDF reports',
  },
  { id: 'p5', name: 'audit.view', module: 'Security', description: 'Inspect system audit trail' },
]

const initialAssigned: PermissionItem[] = [
  { id: 'p6', name: 'users.read', module: 'Users', description: 'View user profiles and roles' },
  { id: 'p7', name: 'billing.view', module: 'Billing', description: 'View invoices and payouts' },
]

const permissionLists = ref<[PermissionItem[], PermissionItem[]]>([
  [...initialAvailable],
  [...initialAssigned],
])

const moduleColor = (module: string): 'primary' | 'success' | 'warning' | 'info' | 'light' => {
  if (module === 'Users') return 'primary'
  if (module === 'Billing') return 'success'
  if (module === 'Security') return 'warning'
  if (module === 'Analytics') return 'info'
  return 'light'
}

const reset = () => {
  permissionLists.value = [[...initialAvailable], [...initialAssigned]]
  toast.info('Permissions reset to default')
}

const save = () => {
  const count = permissionLists.value[1].length
  toast.success(`Saved ${count} assigned permissions`)
}
</script>
