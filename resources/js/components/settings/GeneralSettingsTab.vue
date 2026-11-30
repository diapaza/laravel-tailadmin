<template>
  <div class="space-y-6">
    <ComponentCard
      title="Identidad de la Organización"
      desc="Información principal del espacio de trabajo y correo de contacto."
    >
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <BaseLabel label-for="cfg-workspace" label="Nombre del espacio de trabajo" />
          <BaseInput
            id="cfg-workspace"
            v-model="general.workspaceName"
            placeholder="Ej. TailAdmin Enterprise"
          />
        </div>

        <div>
          <BaseLabel label-for="cfg-domain" label="Dominio principal" />
          <BaseInput id="cfg-domain" v-model="general.domain" placeholder="admin.empresa.com" />
        </div>

        <div>
          <BaseLabel label-for="cfg-email" label="Correo de soporte" />
          <BaseInput
            id="cfg-email"
            v-model="general.supportEmail"
            type="email"
            placeholder="soporte@empresa.com"
          />
        </div>

        <div>
          <BaseLabel label="Fecha de cierre fiscal" />
          <BaseDatePicker v-model="general.fiscalCloseDate" />
        </div>

        <div class="md:col-span-2">
          <BaseLabel label-for="cfg-desc" label="Descripción del entorno" />
          <BaseTextarea
            id="cfg-desc"
            v-model="general.description"
            :rows="3"
            placeholder="Describe el propósito de este panel..."
          />
        </div>
      </div>
    </ComponentCard>

    <ComponentCard
      title="Región, Moneda y Marca"
      desc="Configuración regional y color de acento corporativo."
    >
      <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div>
          <BaseLabel label="Zona horaria" />
          <BaseSelect v-model="general.timezone" :options="timezoneOptions" />
        </div>
        <div>
          <BaseLabel label="Idioma de la interfaz" />
          <BaseSelect v-model="general.language" :options="languageOptions" />
        </div>
        <div>
          <BaseLabel label="Moneda por defecto" />
          <BaseSelect v-model="general.currency" :options="currencyOptions" />
        </div>
      </div>

      <div class="mt-5 border-t border-gray-100 pt-5 dark:border-gray-800">
        <BaseLabel label="Color corporativo principal" />
        <BaseColorPicker v-model="general.brandColor" class="mt-2" />
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import BaseColorPicker from '@/components/base/BaseColorPicker.vue'
import BaseDatePicker from '@/components/base/BaseDatePicker.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseTextarea from '@/components/base/BaseTextarea.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import type { AppSettings } from '@/composables/useAppSettings'

const general = defineModel<AppSettings['general']>({ required: true })

const timezoneOptions = [
  { value: 'America/Lima', label: '(UTC-05:00) Lima / Bogotá' },
  { value: 'America/Mexico_City', label: '(UTC-06:00) Ciudad de México' },
  { value: 'America/New_York', label: '(UTC-05:00) Nueva York' },
  { value: 'Europe/Madrid', label: '(UTC+01:00) Madrid' },
]

const languageOptions = [
  { value: 'es', label: 'Español (ES)' },
  { value: 'en', label: 'English (US)' },
  { value: 'pt', label: 'Português (BR)' },
]

const currencyOptions = [
  { value: 'USD', label: 'USD ($) — Dólar estadounidense' },
  { value: 'PEN', label: 'PEN (S/) — Sol peruano' },
  { value: 'EUR', label: 'EUR (€) — Euro' },
  { value: 'MXN', label: 'MXN ($) — Peso mexicano' },
]
</script>
