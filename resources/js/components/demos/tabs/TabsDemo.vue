<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <!-- Basic Tabs -->
      <ComponentCard title="Basic">
        <BaseTabs v-model="basicTab" :tabs="basicTabs">
          <template #panel-overview>
            <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Overview organizes high-level metrics and key project status into a single,
              easy-to-scan section. Use keyboard arrows (<code class="text-brand-500">←</code> /
              <code class="text-brand-500">→</code>) to switch tabs effortlessly.
            </p>
          </template>
          <template #panel-activity>
            <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Recent activity logs show deployments, pull request merges, and team comments in
              chronological order.
            </p>
          </template>
          <template #panel-members>
            <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Manage workspace collaborators, assign roles, and review pending invitations from this
              panel.
            </p>
          </template>
        </BaseTabs>
      </ComponentCard>

      <!-- Dynamic Tabs -->
      <ComponentCard title="Dynamic">
        <div class="mb-4 flex flex-wrap items-center gap-2">
          <BaseButton size="sm" variant="primary" @click="addDynamicTab"> Add Tab </BaseButton>
          <BaseButton
            size="sm"
            variant="outline"
            :disabled="dynamicTabs.length <= 1"
            @click="removeActiveDynamicTab"
          >
            Remove Active
          </BaseButton>
        </div>

        <BaseTabs v-model="dynamicActiveTab" :tabs="dynamicTabs" variant="bordered" scrollable>
          <template #default="{ currentTab }">
            <div
              class="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-white/[0.02]"
            >
              <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
                {{ currentTab.label }}
              </h4>
              <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {{ dynamicContentMap[String(currentTab.value)] }}
              </p>
            </div>
          </template>
        </BaseTabs>
      </ComponentCard>

      <!-- Pills Variant with Icons, Badges & Disabled -->
      <ComponentCard title="Pills, Icons, Badges & Disabled">
        <BaseTabs v-model="pillsTab" :tabs="pillsTabs" variant="pills">
          <template #default="{ currentTab }">
            <p class="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
              Active section:
              <strong class="font-semibold text-gray-800 dark:text-white/90">{{
                currentTab.label
              }}</strong
              >. Pills variant provides a sleek segmented control look with optional icons,
              counters, and disabled states.
            </p>
          </template>
        </BaseTabs>
      </ComponentCard>

      <!-- Vertical Tabs -->
      <ComponentCard title="Vertical Orientation">
        <BaseTabs
          v-model="verticalTab"
          :tabs="verticalTabs"
          orientation="vertical"
          variant="underline"
        >
          <template #default="{ currentTab }">
            <div
              class="rounded-xl border border-gray-100 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-white/[0.02]"
            >
              <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">
                {{ currentTab.label }}
              </h4>
              <p class="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Vertical tabs work great for multi-section configuration screens and documentation
                sidebars.
              </p>
            </div>
          </template>
        </BaseTabs>
      </ComponentCard>
    </div>

    <!-- Shared Composition Example -->
    <SettingsTabsCard />
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseTabs, { type TabItem } from '@/components/base/BaseTabs.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import SettingsTabsCard from '@/components/shared/SettingsTabsCard.vue'
import { BellIcon, GridIcon, MailIcon, SettingsIcon, UserGroupIcon } from '@/icons'

const basicTab = ref<string | number>('overview')
const basicTabs: TabItem[] = [
  { value: 'overview', label: 'Overview' },
  { value: 'activity', label: 'Activity' },
  { value: 'members', label: 'Members' },
]

let nextTabId = 4
const dynamicActiveTab = ref<string | number>('tab-1')
const dynamicTabs = ref<TabItem[]>([
  { value: 'tab-1', label: 'Tab 1' },
  { value: 'tab-2', label: 'Tab 2' },
  { value: 'tab-3', label: 'Tab 3' },
])
const dynamicContentMap = reactive<Record<string, string>>({
  'tab-1': 'Content synchronized from array item #1. Add or remove tabs to test live reactivity.',
  'tab-2':
    'Content synchronized from array item #2. Active selection automatically falls back when removed.',
  'tab-3': 'Content synchronized from array item #3. Long tab lists scroll smoothly horizontally.',
})

const addDynamicTab = () => {
  const key = `tab-${nextTabId}`
  dynamicTabs.value.push({ value: key, label: `Tab ${nextTabId}` })
  dynamicContentMap[key] = `Dynamically created panel for Tab ${nextTabId}.`
  dynamicActiveTab.value = key
  nextTabId++
}

const removeActiveDynamicTab = () => {
  if (dynamicTabs.value.length <= 1) return
  const key = String(dynamicActiveTab.value)
  dynamicTabs.value = dynamicTabs.value.filter((t) => t.value !== key)
  delete dynamicContentMap[key]
}

const pillsTab = ref<string | number>('inbox')
const pillsTabs: TabItem[] = [
  { value: 'inbox', label: 'Inbox', icon: MailIcon, badge: 12 },
  { value: 'alerts', label: 'Alerts', icon: BellIcon, badge: 3 },
  { value: 'team', label: 'Team', icon: UserGroupIcon },
  { value: 'archived', label: 'Archived', disabled: true },
]

const verticalTab = ref<string | number>('dashboard')
const verticalTabs: TabItem[] = [
  { value: 'dashboard', label: 'Dashboard', icon: GridIcon },
  { value: 'messages', label: 'Messages', icon: MailIcon, badge: 5 },
  { value: 'preferences', label: 'Preferences', icon: SettingsIcon },
]
</script>
