<template>
  <div
    class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3 dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <!-- Add Inventory Objects -->
    <div class="flex flex-wrap items-center gap-2">
      <BaseButton
        v-for="(preset, idx) in presets"
        :key="preset.key"
        size="sm"
        :variant="idx === 0 ? 'primary' : 'outline'"
        @click="emit('add-preset', preset.key)"
      >
        + {{ preset.label }}
      </BaseButton>
    </div>

    <!-- Viewport & History Controls -->
    <div class="flex flex-wrap items-center gap-2">
      <div class="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-700">
        <button
          type="button"
          class="px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
          title="Zoom Out"
          @click="emit('zoom-out')"
        >
          −
        </button>
        <button
          type="button"
          class="border-x border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/5"
          title="Reset Zoom"
          @click="emit('reset-view')"
        >
          {{ Math.round(scale * 100) }}%
        </button>
        <button
          type="button"
          class="px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
          title="Zoom In"
          @click="emit('zoom-in')"
        >
          +
        </button>
      </div>

      <BaseButton
        size="sm"
        :variant="showGrid ? 'primary' : 'outline'"
        @click="emit('toggle-grid')"
      >
        Grilla
      </BaseButton>
      <BaseButton
        size="sm"
        :variant="snapToGrid ? 'primary' : 'outline'"
        @click="emit('toggle-snap')"
      >
        Snap
      </BaseButton>

      <BaseButton size="sm" variant="outline" :disabled="!canUndo" @click="emit('undo')">
        Deshacer
      </BaseButton>
      <BaseButton size="sm" variant="outline" :disabled="!canRedo" @click="emit('redo')">
        Rehacer
      </BaseButton>

      <BaseButton size="sm" variant="outline" @click="emit('export-png')">
        Exportar PNG
      </BaseButton>
      <BaseButton size="sm" variant="outline" @click="emit('export-json')">
        Copiar JSON
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'

export interface MapAddPreset {
  key: string
  label: string
}

withDefaults(
  defineProps<{
    presets?: MapAddPreset[]
    scale: number
    showGrid: boolean
    snapToGrid: boolean
    canUndo: boolean
    canRedo: boolean
  }>(),
  {
    presets: () => [
      { key: 'rack', label: 'Rack / Estante' },
      { key: 'pc', label: 'Equipo PC' },
      { key: 'server', label: 'Servidor / Red' },
      { key: 'zone', label: 'Zona Almacén' },
    ],
  },
)

const emit = defineEmits<{
  (e: 'add-preset', presetKey: string): void
  (e: 'zoom-in'): void
  (e: 'zoom-out'): void
  (e: 'reset-view'): void
  (e: 'toggle-grid'): void
  (e: 'toggle-snap'): void
  (e: 'undo'): void
  (e: 'redo'): void
  (e: 'export-png'): void
  (e: 'export-json'): void
}>()
</script>
