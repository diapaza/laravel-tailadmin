<template>
  <div class="space-y-5">
    <div class="flex flex-col items-start gap-3.5">
      <BaseSwitch
        v-model="notificationsEnabled"
        label="Notificaciones push"
        description="Recibir alertas de inventario en tiempo real"
      />
      <BaseSwitch
        v-model="autoBackup"
        color="success"
        label="Respaldo automático"
        description="Sincronizar cambios diariamente a medianoche"
      />
      <BaseSwitch
        v-model="maintenanceMode"
        color="warning"
        label="Modo mantenimiento"
        description="Restringe el acceso temporalmente durante actualizaciones"
      />
      <BaseSwitch v-model="lockedOption" disabled label="Opción bloqueada por política" />
    </div>

    <div class="border-t border-gray-100 pt-4 dark:border-gray-800">
      <BaseLabel label="Calificación de satisfacción" />
      <div class="mt-2 flex flex-wrap items-center gap-6">
        <BaseRating v-model="rating" show-score />
        <BaseRating :model-value="4" readonly size="sm" show-score />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseRating from '@/components/base/BaseRating.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'

const notificationsEnabled = ref(true)
const autoBackup = ref(true)
const maintenanceMode = ref(false)
const lockedOption = ref(false)
const rating = ref(4)
</script>
