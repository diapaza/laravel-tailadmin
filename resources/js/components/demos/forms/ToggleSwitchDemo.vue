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
    </div>

    <div class="border-t border-gray-100 pt-4 dark:border-gray-800">
      <BaseLabel label="Soft Pill Switch" />
      <div class="mt-3 flex flex-col items-start gap-4">
        <BaseSwitch
          v-model="softToggle"
          variant="soft"
          rounded="lg"
          size="md"
          :label="softToggle ? 'Activado' : 'Desactivado'"
        />
        <BaseSwitch
          v-model="softToggleActive"
          variant="soft"
          rounded="full"
          size="md"
          :label="softToggleActive ? 'Activado' : 'Desactivado'"
        />
      </div>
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
const softToggle = ref(false)
const softToggleActive = ref(true)
const rating = ref(4)
</script>
