<template>
  <div class="space-y-6">
    <ComponentCard
      title="Acceso API y Webhooks"
      desc="Credenciales y endpoints para integraciones externas."
    >
      <div class="space-y-5">
        <div>
          <BaseLabel label="API Key de producción" />
          <div class="flex flex-wrap items-center gap-2">
            <div class="min-w-0 flex-1">
              <BaseInput
                :model-value="integrations.apiKey"
                readonly
                class-name="font-mono text-xs"
              />
            </div>
            <BaseCopyButton :text="integrations.apiKey" label="Copiar" copied-label="Copiado" />
            <BaseButton size="sm" variant="outline" @click="confirmRegenerateKey">
              Rotar clave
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
          />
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
          title="Modo Sandbox (Pruebas)"
          description="Envía los eventos a un entorno de prueba sin afectar producción."
        >
          <BaseSwitch v-model="integrations.sandboxMode" color="warning" size="sm" />
        </SettingsRow>
      </div>
    </ComponentCard>

    <ComponentCard
      title="Respaldo y Zona de Peligro"
      desc="Exporta tu configuración actual o restablece los valores predeterminados."
    >
      <BaseAlert
        variant="warning"
        title="Restablecer configuración"
        message="Esta acción devolverá todas las pestañas de configuración a sus valores de fábrica."
      />

      <div class="mt-4 flex flex-wrap items-center justify-end gap-3">
        <BaseButton size="sm" variant="outline" @click="emit('export-json')">
          Exportar JSON
        </BaseButton>
        <BaseButton size="sm" variant="danger" @click="confirmReset">
          Restablecer valores
        </BaseButton>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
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
