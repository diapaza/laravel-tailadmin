<template>
  <div class="space-y-6">
    <!-- Top Action Bar -->
    <div
      class="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-theme-sm dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <div class="flex items-center gap-3.5">
        <div
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
        >
          <Settings class="h-5 w-5" />
        </div>
        <div>
          <div class="flex items-center gap-2.5">
            <h2 class="text-base font-semibold text-gray-800 dark:text-white/90">
              Configuración del Sistema
            </h2>
            <BaseBadge v-if="isDirty" color="warning" variant="light" size="sm">
              Sin guardar
            </BaseBadge>
            <BaseBadge v-else color="success" variant="light" size="sm"> Sincronizado </BaseBadge>
          </div>
          <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Organización, apariencia, alertas, seguridad e integraciones API.
          </p>
        </div>
      </div>

      <BaseSplitButton
        label="Guardar cambios"
        :items="saveMenuItems"
        @click="handleSave"
        @select="handleSplitAction"
      />
    </div>

    <!-- Settings Tabs -->
    <BaseTabs v-model="activeTab" :tabs="tabs" orientation="vertical" variant="pills">
      <template #panel-general>
        <GeneralSettingsTab v-model="settings.general" />
      </template>

      <template #panel-appearance>
        <AppearanceSettingsTab v-model="settings.appearance" />
      </template>

      <template #panel-notifications>
        <NotificationsSettingsTab v-model="settings.notifications" />
      </template>

      <template #panel-security>
        <SecuritySettingsTab
          v-model="settings.security"
          :sessions="sessions"
          @revoke-session="handleRevokeSession"
        />
      </template>

      <template #panel-integrations>
        <IntegrationsSettingsTab
          v-model="settings.integrations"
          @regenerate-key="handleRegenerateKey"
          @export-json="handleExportJson"
          @reset-settings="handleReset"
        />
      </template>
    </BaseTabs>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { Bell, Building2, Palette, ShieldCheck, Settings, Webhook } from '@lucide/vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseSplitButton, { type SplitButtonItem } from '@/components/base/BaseSplitButton.vue'
import BaseTabs, { type TabItem } from '@/components/base/BaseTabs.vue'
import AppearanceSettingsTab from '@/components/settings/AppearanceSettingsTab.vue'
import GeneralSettingsTab from '@/components/settings/GeneralSettingsTab.vue'
import IntegrationsSettingsTab from '@/components/settings/IntegrationsSettingsTab.vue'
import NotificationsSettingsTab from '@/components/settings/NotificationsSettingsTab.vue'
import SecuritySettingsTab from '@/components/settings/SecuritySettingsTab.vue'
import { useAppSettings } from '@/composables/useAppSettings'
import { useDialog } from '@/composables/useDialog'
import { useUIStore } from '@/stores/ui.store'

const uiStore = useUIStore()
const dialog = useDialog()
const {
  settings,
  sessions,
  isDirty,
  saveSettings,
  resetSettings,
  regenerateApiKey,
  revokeSession,
  exportSettingsJson,
} = useAppSettings()

const activeTab = ref('general')

const tabs = computed<TabItem[]>(() => [
  { value: 'general', label: 'General', icon: Building2 },
  { value: 'appearance', label: 'Apariencia', icon: Palette },
  { value: 'notifications', label: 'Notificaciones', icon: Bell },
  {
    value: 'security',
    label: 'Seguridad',
    icon: ShieldCheck,
    badge: sessions.value.length,
  },
  { value: 'integrations', label: 'Integraciones y API', icon: Webhook },
])

const saveMenuItems: SplitButtonItem[] = [
  { key: 'export', label: 'Exportar JSON' },
  { key: 'reset', label: 'Restablecer valores', danger: true },
]

const handleSave = () => {
  saveSettings()
  uiStore.addNotification({
    type: 'success',
    message: 'Configuración guardada correctamente.',
  })
}

const handleExportJson = () => {
  exportSettingsJson()
  uiStore.addNotification({
    type: 'info',
    message: 'Archivo tailadmin-configuration.json descargado.',
  })
}

const handleReset = () => {
  resetSettings()
  uiStore.addNotification({
    type: 'warning',
    message: 'Configuración restablecida a los valores predeterminados.',
  })
}

const handleRegenerateKey = () => {
  regenerateApiKey()
  uiStore.addNotification({
    type: 'success',
    message: 'Nueva API Key generada. Recuerda guardar los cambios.',
  })
}

const handleRevokeSession = (id: string) => {
  revokeSession(id)
  uiStore.addNotification({
    type: 'info',
    message: 'Sesión remota cerrada correctamente.',
  })
}

const handleSplitAction = async (key: string) => {
  if (key === 'export') {
    handleExportJson()
  } else if (key === 'reset') {
    const confirmed = await dialog.confirm({
      title: '¿Restablecer configuración?',
      description: 'Se restaurarán todos los ajustes predeterminados.',
      confirmLabel: 'Sí, restablecer',
      cancelLabel: 'Cancelar',
      destructive: true,
    })
    if (confirmed) handleReset()
  }
}
</script>
