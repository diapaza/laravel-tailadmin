<template>
  <div class="space-y-6">
    <ComponentCard title="Acceso API y Webhooks">
      <div class="space-y-5">
        <div>
          <BaseLabel label="API Key de producción" />
          <div class="flex flex-wrap items-center gap-2">
            <div class="min-w-0 flex-1">
              <BaseInput :model-value="integrations.apiKey" readonly class-name="font-mono text-xs">
                <template #prepend>
                  <Key class="h-4 w-4 text-gray-400" />
                </template>
              </BaseInput>
            </div>
            <BaseCopyButton :text="integrations.apiKey" label="Copiar" copied-label="Copiado" />
            <BaseButton size="sm" variant="outline" @click="confirmRegenerateKey">
              <RotateCcw class="h-3.5 w-3.5" />
              Rotar
            </BaseButton>
          </div>
        </div>

        <div>
          <BaseLabel label-for="cfg-webhook" label="URL de Webhook" />
          <BaseInput
            id="cfg-webhook"
            v-model="integrations.webhookUrl"
            type="url"
            placeholder="https://api.empresa.com/webhooks"
          >
            <template #prepend>
              <Webhook class="h-4 w-4 text-gray-400" />
            </template>
          </BaseInput>
        </div>

        <div>
          <BaseLabel label="Eventos suscritos" />
          <BaseMultiSelect
            v-model="selectedWebhookOptions"
            :options="webhookEventOptions"
            placeholder="Seleccionar eventos..."
          />
        </div>

        <SettingsRow
          title="Modo Sandbox"
          description="Envía eventos a pruebas sin afectar producción."
          :icon="FlaskConical"
          icon-tone="warning"
        >
          <BaseSwitch v-model="integrations.sandboxMode" color="warning" size="sm" />
        </SettingsRow>
      </div>
    </ComponentCard>

    <ComponentCard title="Respaldo y Zona de Peligro">
      <BaseAlert
        variant="warning"
        title="Restablecer configuración"
        message="Devolverá todas las pestañas a sus valores de fábrica."
      />

      <div class="mt-4 flex flex-wrap items-center justify-end gap-3">
        <BaseButton size="sm" variant="outline" @click="emit('export-json')">
          <Download class="h-3.5 w-3.5" />
          Exportar JSON
        </BaseButton>
        <BaseButton size="sm" variant="danger" @click="confirmReset">
          <RotateCcw class="h-3.5 w-3.5" />
          Restablecer
        </BaseButton>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Download, FlaskConical, Key, RotateCcw, Webhook } from '@lucide/vue'
import BaseAlert from '@/components/base/BaseAlert.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCopyButton from '@/components/base/BaseCopyButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseMultiSelect from '@/components/base/BaseMultiSelect.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import SettingsRow from '@/components/shared/SettingsRow.vue'
import type { AppSettings } from '@/composables/useAppSettings'
import { useDialog } from '@/composables/useDialog'
import type { SelectOption } from '@/composables/useSelect'

const integrations = defineModel<AppSettings['integrations']>({ required: true })

const emit = defineEmits<{
  (e: 'regenerate-key'): void
  (e: 'export-json'): void
  (e: 'reset-settings'): void
}>()

const dialog = useDialog()

const webhookEventOptions: SelectOption[] = [
  { value: 'order.created', label: 'order.created' },
  { value: 'order.updated', label: 'order.updated' },
  { value: 'inventory.low', label: 'inventory.low' },
  { value: 'user.login', label: 'user.login' },
]

const selectedWebhookOptions = computed<SelectOption[]>({
  get: () =>
    webhookEventOptions.filter((opt) =>
      integrations.value.webhookEvents.includes(String(opt.value)),
    ),
  set: (opts) => {
    integrations.value.webhookEvents = opts.map((o) => String(o.value))
  },
})

const confirmRegenerateKey = async () => {
  const confirmed = await dialog.confirm({
    title: '¿Rotar API Key?',
    description: 'La clave actual dejará de funcionar de inmediato en las integraciones activas.',
    confirmLabel: 'Sí, rotar clave',
    cancelLabel: 'Cancelar',
    destructive: true,
  })
  if (confirmed) {
    emit('regenerate-key')
  }
}

const confirmReset = async () => {
  const confirmed = await dialog.confirm({
    title: '¿Restablecer configuración?',
    description: 'Se perderán los ajustes personalizados guardados en este navegador.',
    confirmLabel: 'Sí, restablecer',
    cancelLabel: 'Cancelar',
    destructive: true,
  })
  if (confirmed) {
    emit('reset-settings')
  }
}
</script>
