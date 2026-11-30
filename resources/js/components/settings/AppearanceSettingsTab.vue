<template>
  <div class="space-y-6">
    <ComponentCard title="Tema de la Interfaz">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <!-- Light Theme Card -->
        <button
          type="button"
          :class="[
            'group relative flex flex-col gap-3 rounded-xl border-2 p-4 text-left transition-all',
            !isDarkMode
              ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-500/10'
              : 'border-gray-200 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700',
          ]"
          @click="setTheme('light')"
        >
          <!-- Mini Preview Light -->
          <div
            class="flex h-20 w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50"
          >
            <div class="w-1/4 bg-[#1D2D44] p-2 space-y-1.5">
              <div class="h-2 w-3/4 rounded bg-white/30" />
              <div class="h-1.5 w-full rounded bg-white/15" />
              <div class="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
            <div class="flex-1 p-2 space-y-2">
              <div class="h-2.5 w-1/2 rounded bg-white shadow-2xs" />
              <div class="grid grid-cols-2 gap-1.5">
                <div class="h-8 rounded bg-white border border-gray-200" />
                <div class="h-8 rounded bg-white border border-gray-200" />
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span
                class="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400"
              >
                <Sun class="h-4 w-4" />
              </span>
              <span class="text-sm font-semibold text-gray-800 dark:text-white/90">Modo Claro</span>
            </div>
            <span
              v-if="!isDarkMode"
              class="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white"
            >
              <Check class="h-3 w-3" />
            </span>
          </div>
        </button>

        <!-- Dark Theme Card -->
        <button
          type="button"
          :class="[
            'group relative flex flex-col gap-3 rounded-xl border-2 p-4 text-left transition-all',
            isDarkMode
              ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-500/10'
              : 'border-gray-200 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700',
          ]"
          @click="setTheme('dark')"
        >
          <!-- Mini Preview Dark -->
          <div
            class="flex h-20 w-full overflow-hidden rounded-lg border border-gray-800 bg-gray-900"
          >
            <div class="w-1/4 bg-[#0D1321] p-2 space-y-1.5">
              <div class="h-2 w-3/4 rounded bg-white/25" />
              <div class="h-1.5 w-full rounded bg-white/10" />
              <div class="h-1.5 w-2/3 rounded bg-white/10" />
            </div>
            <div class="flex-1 p-2 space-y-2">
              <div class="h-2.5 w-1/2 rounded bg-gray-800" />
              <div class="grid grid-cols-2 gap-1.5">
                <div class="h-8 rounded bg-gray-800 border border-gray-700" />
                <div class="h-8 rounded bg-gray-800 border border-gray-700" />
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span
                class="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
              >
                <Moon class="h-4 w-4" />
              </span>
              <span class="text-sm font-semibold text-gray-800 dark:text-white/90"
                >Modo Oscuro</span
              >
            </div>
            <span
              v-if="isDarkMode"
              class="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500 text-white"
            >
              <Check class="h-3 w-3" />
            </span>
          </div>
        </button>
      </div>
    </ComponentCard>

    <ComponentCard title="Navegación y Densidad">
      <SettingsRow
        title="Densidad de tablas"
        description="Espaciado vertical en tablas y listas."
        :icon="SlidersHorizontal"
        icon-tone="brand"
      >
        <BaseSegmentedControl v-model="appearance.density" :options="densityOptions" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Sidebar expandido al iniciar"
        description="Menú lateral desplegado en escritorio."
        :icon="PanelLeft"
        icon-tone="neutral"
      >
        <BaseSwitch v-model="appearance.sidebarExpandedByDefault" variant="soft" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Contadores en el sidebar"
        description="Badges numéricos de alertas pendientes."
        :icon="Bell"
        icon-tone="warning"
      >
        <BaseSwitch v-model="appearance.showSidebarBadges" variant="soft" size="sm" />
      </SettingsRow>

      <SettingsRow
        title="Reducir animaciones"
        description="Minimiza transiciones visuales."
        :icon="Sparkles"
        icon-tone="success"
      >
        <BaseSwitch v-model="appearance.reducedMotion" variant="soft" size="sm" />
      </SettingsRow>
    </ComponentCard>

    <ComponentCard title="Atajos de Teclado">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          class="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-800"
        >
          <span class="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Keyboard class="h-4 w-4 text-gray-400" />
            Paleta de comandos
          </span>
          <span class="inline-flex items-center gap-1">
            <BaseKbd>Ctrl</BaseKbd> + <BaseKbd>K</BaseKbd>
          </span>
        </div>
        <div
          class="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-800"
        >
          <span class="inline-flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
            <Keyboard class="h-4 w-4 text-gray-400" />
            Cerrar overlays
          </span>
          <BaseKbd>ESC</BaseKbd>
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import {
  Bell,
  Check,
  Keyboard,
  Moon,
  PanelLeft,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from '@lucide/vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import BaseSegmentedControl from '@/components/base/BaseSegmentedControl.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import SettingsRow from '@/components/shared/SettingsRow.vue'
import type { AppSettings } from '@/composables/useAppSettings'
import { useTheme } from '@/composables/useTheme'

const appearance = defineModel<AppSettings['appearance']>({ required: true })

const { isDarkMode, toggleTheme } = useTheme()

const setTheme = (mode: 'light' | 'dark') => {
  if ((mode === 'dark' && !isDarkMode.value) || (mode === 'light' && isDarkMode.value)) {
    toggleTheme()
  }
}

const densityOptions = [
  { value: 'compact', label: 'Compacta' },
  { value: 'normal', label: 'Normal' },
  { value: 'comfortable', label: 'Amplia' },
]
</script>
