<template>
  <BaseCard
    title="Workspace Settings"
    description="Manage general preferences, notifications, and security."
  >
    <BaseTabs v-model="activeTab" :tabs="tabs" variant="underline">
      <template #panel-general>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <BaseLabel label-for="ws-name" label="Workspace Name" />
            <BaseInput id="ws-name" v-model="settings.workspaceName" type="text" />
          </div>
          <div>
            <BaseLabel label-for="ws-email" label="Support Email" />
            <BaseInput id="ws-email" v-model="settings.supportEmail" type="email" />
          </div>
        </div>
        <div class="mt-5 flex justify-end">
          <BaseButton size="sm" variant="primary" @click="save('General settings saved')">
            Save General
          </BaseButton>
        </div>
      </template>

      <template #panel-notifications>
        <div class="flex flex-col gap-3 text-gray-700 dark:text-gray-300">
          <BaseCheckbox v-model="settings.emailAlerts" label="Email notifications for new orders" />
          <BaseCheckbox v-model="settings.weeklyDigest" label="Weekly analytics digest report" />
          <BaseCheckbox
            v-model="settings.securityAlerts"
            label="Instant alerts for suspicious sign-ins"
          />
        </div>
        <div class="mt-5 flex justify-end">
          <BaseButton size="sm" variant="primary" @click="save('Notification preferences saved')">
            Save Preferences
          </BaseButton>
        </div>
      </template>

      <template #panel-security>
        <div class="space-y-4">
          <div
            class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50/70 p-4 dark:border-gray-800 dark:bg-white/[0.02]"
          >
            <div>
              <p class="text-sm font-medium text-gray-800 dark:text-white/90">
                Two-Factor Authentication
              </p>
              <p class="text-theme-xs text-gray-500 dark:text-gray-400">
                Protect workspace members with an extra verification step.
              </p>
            </div>
            <BaseBadge :color="settings.twoFactor ? 'success' : 'warning'" size="sm">
              {{ settings.twoFactor ? 'Enabled' : 'Disabled' }}
            </BaseBadge>
          </div>
          <BaseCheckbox v-model="settings.twoFactor" label="Require 2FA for all admin users" />
        </div>
        <div class="mt-5 flex justify-end">
          <BaseButton size="sm" variant="primary" @click="save('Security policy updated')">
            Update Security
          </BaseButton>
        </div>
      </template>
    </BaseTabs>
  </BaseCard>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseCheckbox from '@/components/base/BaseCheckbox.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseTabs, { type TabItem } from '@/components/base/BaseTabs.vue'
import { BellIcon, PlugInIcon, SettingsIcon } from '@/icons'

const activeTab = ref<string | number>('general')

const tabs: TabItem[] = [
  { value: 'general', label: 'General', icon: SettingsIcon },
  { value: 'notifications', label: 'Notifications', icon: BellIcon, badge: 3 },
  { value: 'security', label: 'Security', icon: PlugInIcon },
]

const settings = reactive({
  workspaceName: 'TailAdmin Studio',
  supportEmail: 'support@tailadmin.dev',
  emailAlerts: true,
  weeklyDigest: true,
  securityAlerts: true,
  twoFactor: true,
})

const save = (message: string) => {
  toast.success(message)
}
</script>
