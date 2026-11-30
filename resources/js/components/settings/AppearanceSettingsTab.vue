<template>
  <div class="space-y-6">
    <ComponentCard
      title="Tema y Visualización"
      desc="Personaliza el aspecto visual y el comportamiento de la navegación."
    >
      <SettingsRow
        title="Modo de color"
        description="Cambia instantáneamente entre tema claro y modo oscuro."
      >
        <BaseSegmentedControl
          :model-value="currentTheme"
          :options="themeOptions"
          size="sm"
          @update:model-value="onThemeChange"
        />
      </SettingsRow>

      <SettingsRow
        title="Densidad de tablas y listas"
        description="Ajusta el espaciado vertical en vistas de datos."
      >
        <BaseSegmentedControl v-model="appearance.density" :options="densityOptions" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Expandir sidebar al iniciar"
        description="Mantiene el menú lateral desplegado en pantallas de escritorio."
      >
        <BaseSwitch v-model="appearance.sidebarExpandedByDefault" variant="soft" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Mostrar contadores numéricos en el sidebar"
        description="Muestra badges de alerta en elementos con novedades pendientes."
      >
        <BaseSwitch v-model="appearance.showSidebarBadges" variant="soft" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Reducir animaciones"
        description="Minimiza transiciones de paneles y diálogos para mayor accesibilidad."
      >
        <BaseSwitch v-model="appearance.reducedMotion" variant="soft" size="sm" />
      </SettingsRow>
    </ComponentCard>

    <ComponentCard title="Atajos de Teclado" desc="Accesos rápidos activos en toda la aplicación.">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          class="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-800"
        >
          <span class="text-sm text-gray-700 dark:text-gray-300">Abrir paleta de comandos</span>
          <span class="inline-flex items-center gap-1">
            <BaseKbd>Ctrl</BaseKbd> + <BaseKbd>K</BaseKbd>
          </span>
        </div>
        <div
          class="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-800"
        >
          <span class="text-sm text-gray-700 dark:text-gray-300">Cerrar modales / drawers</span>
          <BaseKbd>ESC</BaseKbd>
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import BaseSegmentedControl from '@/components/base/BaseSegmentedControl.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import SettingsRow from '@/components/shared/SettingsRow.vue'
import type { AppSettings } from '@/composables/useAppSettings'
import { useTheme } from '@/composables/useTheme'

const appearance = defineModel<AppSettings['appearance']>({ required: true })

const { isDarkMode, toggleTheme } = useTheme()

const currentTheme = computed(() => (isDarkMode.value ? 'dark' : 'light'))

const onThemeChange = (value: string) => {
  if ((value === 'dark' && !isDarkMode.value) || (value === 'light' && isDarkMode.value)) {
    toggleTheme()
  }
}

const themeOptions = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
]

const densityOptions = [
  { value: 'compact', label: 'Compacta' },
  { value: 'normal', label: 'Normal' },
  { value: 'comfortable', label: 'Amplia' },
]
</script>
