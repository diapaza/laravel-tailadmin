<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ComponentCard title="Segmented Control & Split Button">
        <div class="space-y-5">
          <div>
            <BaseSegmentedControl v-model="selectedView" :options="viewOptions" />
            <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
              Modo activo: <strong>{{ selectedView }}</strong>
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <BaseSplitButton
              label="Exportar CSV"
              :items="exportActions"
              @click="handleExportCsv"
              @select="handleSplitAction"
            />
            <BaseSplitButton
              label="Acciones"
              variant="outline"
              size="sm"
              :items="secondaryActions"
              @click="lastAction = 'Acción principal'"
              @select="handleSplitAction"
            />
          </div>

          <p v-if="lastAction" class="text-xs text-brand-600 dark:text-brand-400">
            Última acción: {{ lastAction }}
          </p>
        </div>
      </ComponentCard>

      <ComponentCard title="Keyboard Shortcuts (BaseKbd) & Lightbox">
        <div class="space-y-5">
          <div class="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
            <span>Abrir Command Palette:</span>
            <span class="inline-flex items-center gap-1">
              <BaseKbd>Ctrl</BaseKbd> + <BaseKbd>K</BaseKbd>
            </span>
            <span class="mx-2 text-gray-300 dark:text-gray-700">|</span>
            <span>Cerrar overlay:</span>
            <BaseKbd>ESC</BaseKbd>
          </div>

          <div>
            <p class="mb-2 text-xs font-medium text-gray-500 dark:text-gray-400">
              Haz clic en cualquier imagen para abrir el visor Lightbox:
            </p>
            <div class="grid grid-cols-3 gap-2.5">
              <button
                v-for="(img, idx) in galleryImages"
                :key="img.src"
                type="button"
                class="group overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800"
                @click="openLightbox(idx)"
              >
                <img
                  :src="img.src"
                  :alt="img.caption"
                  class="h-20 w-full object-cover transition-transform duration-200 group-hover:scale-105"
                />
              </button>
            </div>
          </div>
        </div>
      </ComponentCard>
    </div>

    <ComponentCard title="FilterBar + TableSkeleton + Exportación CSV">
      <div class="space-y-4">
        <FilterBar
          v-model:search="search"
          search-placeholder="Buscar equipo o código..."
          :total-count="filteredAssets.length"
          :has-active-filters="Boolean(search || statusFilter)"
          @clear="clearFilters"
        >
          <template #filters>
            <div class="w-44">
              <BaseSelect
                v-model="statusFilter"
                :options="statusOptions"
                placeholder="Todos los estados"
              />
            </div>
          </template>
          <template #actions>
            <BaseSwitch v-model="showSkeleton" size="sm" label="Simular carga" />
          </template>
        </FilterBar>

        <TableSkeleton v-if="showSkeleton" :rows="4" :columns="4" />

        <div v-else class="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800">
          <div
            v-for="asset in filteredAssets"
            :key="asset.code"
            class="flex items-center justify-between border-b border-gray-100 px-4 py-3 text-sm last:border-b-0 dark:border-gray-800"
          >
            <div>
              <span class="font-mono text-xs text-gray-400">{{ asset.code }}</span>
              <p class="font-medium text-gray-800 dark:text-white/90">
                {{ asset.name }}
              </p>
            </div>
            <BaseBadge
              :color="asset.status === 'Disponible' ? 'success' : 'warning'"
              variant="light"
              size="sm"
            >
              {{ asset.status }}
            </BaseBadge>
          </div>
        </div>
      </div>
    </ComponentCard>

    <BaseLightbox
      v-model:is-open="lightboxOpen"
      v-model:current-index="lightboxIndex"
      :images="galleryImages"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import BaseLightbox, { type LightboxImage } from '@/components/base/BaseLightbox.vue'
import BaseSegmentedControl from '@/components/base/BaseSegmentedControl.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseSplitButton, { type SplitButtonItem } from '@/components/base/BaseSplitButton.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import FilterBar from '@/components/shared/FilterBar.vue'
import TableSkeleton from '@/components/shared/TableSkeleton.vue'
import { useTableExport } from '@/composables/useTableExport'

const { exportToCsv } = useTableExport()

const selectedView = ref('grid')
const viewOptions = [
  { value: 'grid', label: 'Tarjetas' },
  { value: 'table', label: 'Tabla' },
  { value: 'map', label: 'Mapa 2D' },
]

const exportActions: SplitButtonItem[] = [
  { key: 'csv', label: 'Descargar CSV' },
  { key: 'json', label: 'Copiar JSON' },
]

const secondaryActions: SplitButtonItem[] = [
  { key: 'duplicate', label: 'Duplicar selección' },
  { key: 'archive', label: 'Archivar', danger: true },
]

const lastAction = ref('')

const search = ref('')
const statusFilter = ref('')
const showSkeleton = ref(false)

const statusOptions = [
  { value: '', label: 'Todos los estados' },
  { value: 'Disponible', label: 'Disponible' },
  { value: 'Mantenimiento', label: 'Mantenimiento' },
]

const assets = [
  { code: 'INV-LPT-01', name: 'Laptop ThinkPad X1 Carbon', status: 'Disponible' },
  { code: 'INV-SRV-01', name: 'Servidor Dell PowerEdge R750', status: 'Disponible' },
  { code: 'INV-WS-04', name: 'Workstation Diseño 3D', status: 'Mantenimiento' },
  { code: 'INV-NET-02', name: 'Switch Cisco Catalyst 48P', status: 'Disponible' },
]

const filteredAssets = computed(() =>
  assets.filter((a) => {
    const q = search.value.trim().toLowerCase()
    const matchText = !q || a.name.toLowerCase().includes(q) || a.code.toLowerCase().includes(q)
    const matchStatus = !statusFilter.value || a.status === statusFilter.value
    return matchText && matchStatus
  }),
)

const clearFilters = () => {
  search.value = ''
  statusFilter.value = ''
}

const handleExportCsv = () => {
  exportToCsv(
    filteredAssets.value,
    [
      { key: 'code', label: 'Código' },
      { key: 'name', label: 'Equipo' },
      { key: 'status', label: 'Estado' },
    ],
    'inventario-ti.csv',
  )
  lastAction.value = 'CSV exportado (inventario-ti.csv)'
}

const handleSplitAction = (key: string) => {
  if (key === 'csv') {
    handleExportCsv()
    return
  }
  lastAction.value = `Acción ejecutada: ${key}`
}

const lightboxOpen = ref(false)
const lightboxIndex = ref(0)
const galleryImages: LightboxImage[] = [
  { src: '/images/grid-image/image-01.png', caption: 'Centro de Operaciones' },
  { src: '/images/grid-image/image-02.png', caption: 'Infraestructura de Red' },
  { src: '/images/grid-image/image-03.png', caption: 'Almacén Logístico TI' },
]

const openLightbox = (idx: number) => {
  lightboxIndex.value = idx
  lightboxOpen.value = true
}
</script>
