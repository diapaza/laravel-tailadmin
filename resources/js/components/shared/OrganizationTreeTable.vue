<template>
  <BaseCard :title="title" :description="description">
    <template #header>
      <div class="flex items-center gap-2">
        <BaseButton size="sm" variant="outline" @click="tableRef?.expandAll()">
          Expand All
        </BaseButton>
        <BaseButton size="sm" variant="outline" @click="tableRef?.collapseAll()">
          Collapse All
        </BaseButton>
      </div>
    </template>

    <BaseTreeTable
      ref="tableRef"
      v-model:expanded-keys="expandedKeys"
      v-model:selected-keys="selectedKeys"
      :nodes="nodes"
      :columns="columns"
      selection-mode="multiple"
      filterable
      striped
      filter-placeholder="Filter departments or leads..."
    >
      <template #cell-status="{ value }">
        <BaseBadge :color="statusColor(String(value))" size="sm">
          {{ value }}
        </BaseBadge>
      </template>
    </BaseTreeTable>
  </BaseCard>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseTreeTable, {
  type TreeTableColumn,
  type TreeTableNode,
} from '@/components/base/BaseTreeTable.vue'

withDefaults(
  defineProps<{
    title?: string
    description?: string
    nodes: TreeTableNode[]
    columns: TreeTableColumn[]
  }>(),
  {
    title: 'Organization Structure',
    description: 'Shared component composing BaseCard + BaseTreeTable + BaseBadge.',
  },
)

const tableRef = ref<InstanceType<typeof BaseTreeTable> | null>(null)
const expandedKeys = ref<string[]>(['eng', 'prod'])
const selectedKeys = ref<string[]>([])

const statusColor = (status: string): 'success' | 'warning' | 'info' | 'light' => {
  if (status === 'Active') return 'success'
  if (status === 'Hiring') return 'info'
  if (status === 'Review') return 'warning'
  return 'light'
}
</script>
