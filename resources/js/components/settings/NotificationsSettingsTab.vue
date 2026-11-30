<template>
  <div class="space-y-6">
    <ComponentCard
      title="Canales de Notificación"
      desc="Elige qué eventos disparan alertas por correo o notificaciones en tiempo real."
    >
      <SettingsRow
        title="Nuevos pedidos y movimientos"
        description="Enviar correo al registrarse una nueva orden o solicitud."
      >
        <BaseSwitch v-model="notifications.emailOrders" color="primary" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Alertas de inventario TI"
        description="Notificar cuando un equipo pase a mantenimiento o stock crítico."
      >
        <BaseSwitch v-model="notifications.emailInventory" color="warning" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Alertas de seguridad e inicios de sesión"
        description="Avisar inmediatamente ante accesos desde dispositivos nuevos."
      >
        <BaseSwitch v-model="notifications.emailSecurity" color="error" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Notificaciones Push en navegador"
        description="Mostrar alertas instantáneas mientras el panel esté abierto."
      >
        <BaseSwitch v-model="notifications.pushAlerts" color="success" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Resumen periódico de actividad"
        description="Recibir un consolidado de métricas y tareas completadas."
      >
        <BaseSwitch v-model="notifications.weeklyDigest" size="sm" />
      </SettingsRow>
    </ComponentCard>

    <ComponentCard
      title="Programación y Horario Silencioso"
      desc="Evita interrupciones fuera de horario laboral."
    >
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <BaseLabel label="Frecuencia de resumen" />
          <BaseSelect v-model="notifications.digestFrequency" :options="frequencyOptions" />
        </div>
        <div>
          <BaseLabel label-for="cfg-quiet-start" label="Inicio silencio" />
          <BaseInput id="cfg-quiet-start" v-model="notifications.quietHoursStart" type="time" />
        </div>
        <div>
          <BaseLabel label-for="cfg-quiet-end" label="Fin silencio" />
          <BaseInput id="cfg-quiet-end" v-model="notifications.quietHoursEnd" type="time" />
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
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
