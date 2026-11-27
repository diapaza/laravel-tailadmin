<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ComponentCard title="Basic MeterGroup">
        <BaseMeterGroup :items="basicItems" />
      </ComponentCard>

      <ComponentCard title="With Icons & Label Start">
        <BaseMeterGroup :items="iconItems" label-position="start" size="lg" />
      </ComponentCard>

      <ComponentCard title="Vertical Orientation">
        <div class="flex justify-center py-2">
          <BaseMeterGroup :items="basicItems" orientation="vertical" size="lg" />
        </div>
      </ComponentCard>

      <ComponentCard title="Custom Range (Max 200 GB)">
        <BaseMeterGroup :items="customRangeItems" :max="200" size="md">
          <template #start="{ totalPercent }">
            <div class="flex items-center justify-between text-theme-sm">
              <span class="font-medium text-gray-700 dark:text-gray-300"
                >Server Disk Allocation</span
              >
              <span class="font-semibold text-brand-500">{{ totalPercent }}% used</span>
            </div>
          </template>
        </BaseMeterGroup>
      </ComponentCard>
    </div>

    <StorageMeterCard
      title="Cloud Storage Breakdown"
      description="Shared component composing BaseCard + BaseMeterGroup"
      :items="iconItems"
      used-label="74 GB"
      capacity-label="100 GB"
      action-label="Manage Storage"
    />
  </div>
</template>

<script setup lang="ts">
import ComponentCard from '@/components/shared/ComponentCard.vue'
import StorageMeterCard from '@/components/shared/StorageMeterCard.vue'
import BaseMeterGroup, { type MeterItem } from '@/components/base/BaseMeterGroup.vue'
import { GridIcon, MailIcon, PageIcon, PieChartIcon } from '@/icons'

const basicItems: MeterItem[] = [
  { label: 'Apps', value: 24, color: 'primary' },
  { label: 'Messages', value: 16, color: 'success' },
  { label: 'Media', value: 22, color: 'warning' },
  { label: 'System', value: 12, color: 'purple' },
]

const iconItems: MeterItem[] = [
  { label: 'Apps', value: 24, color: 'primary', icon: GridIcon },
  { label: 'Messages', value: 16, color: 'success', icon: MailIcon },
  { label: 'Documents', value: 22, color: 'warning', icon: PageIcon },
  { label: 'Analytics', value: 12, color: 'info', icon: PieChartIcon },
]

const customRangeItems: MeterItem[] = [
  { label: 'Database', value: 64, color: 'primary' },
  { label: 'Backups', value: 48, color: 'info' },
  { label: 'Logs', value: 28, color: 'orange' },
]
</script>
