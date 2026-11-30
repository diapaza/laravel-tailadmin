<template>
  <div class="space-y-6">
    <ComponentCard title="Canales de Notificación">
      <SettingsRow
        title="Pedidos y movimientos"
        description="Avisos al registrar nuevas órdenes."
        :icon="ShoppingBag"
        icon-tone="brand"
      >
        <BaseSwitch v-model="notifications.emailOrders" color="primary" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Alertas de inventario TI"
        description="Cambios a mantenimiento o stock crítico."
        :icon="Package"
        icon-tone="warning"
      >
        <BaseSwitch v-model="notifications.emailInventory" color="warning" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Seguridad y accesos"
        description="Inicios de sesión desde dispositivos nuevos."
        :icon="ShieldAlert"
        icon-tone="error"
      >
        <BaseSwitch v-model="notifications.emailSecurity" color="error" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Notificaciones Push"
        description="Alertas instantáneas en el navegador."
        :icon="BellRing"
        icon-tone="success"
      >
        <BaseSwitch v-model="notifications.pushAlerts" color="success" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Resumen periódico"
        description="Consolidado automático por correo."
        :icon="Mail"
        icon-tone="neutral"
      >
        <BaseSwitch v-model="notifications.weeklyDigest" size="sm" />
      </SettingsRow>
    </ComponentCard>

    <ComponentCard title="Horario Silencioso">
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <BaseLabel label="Frecuencia de resumen" />
          <BaseSelect v-model="notifications.digestFrequency" :options="frequencyOptions" />
        </div>
        <div>
          <BaseLabel label-for="cfg-quiet-start" label="Desde" />
          <BaseInput id="cfg-quiet-start" v-model="notifications.quietHoursStart" type="time" />
        </div>
        <div>
          <BaseLabel label-for="cfg-quiet-end" label="Hasta" />
          <BaseInput id="cfg-quiet-end" v-model="notifications.quietHoursEnd" type="time" />
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { BellRing, Mail, Package, ShieldAlert, ShoppingBag } from '@lucide/vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import SettingsRow from '@/components/shared/SettingsRow.vue'
import type { AppSettings } from '@/composables/useAppSettings'

const notifications = defineModel<AppSettings['notifications']>({ required: true })

const frequencyOptions = [
  { value: 'daily', label: 'Diario (08:00 AM)' },
  { value: 'weekly', label: 'Semanal (Lunes)' },
  { value: 'monthly', label: 'Mensual (Día 1)' },
]
</script>
