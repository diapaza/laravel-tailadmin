<template>
  <div class="space-y-6">
    <!-- Breadcrumbs & Quick Command Palette -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ComponentCard
        title="Breadcrumbs Multinivel"
        desc="Navegación jerárquica con soporte de íconos y separadores."
      >
        <div class="space-y-3.5">
          <div
            class="rounded-xl border border-gray-100 bg-gray-50/70 px-4 py-3 dark:border-gray-800 dark:bg-white/[0.02]"
          >
            <BaseBreadcrumb :items="iconBreadcrumbs" separator="›" />
          </div>
          <div class="px-1">
            <BaseBreadcrumb :items="simpleBreadcrumbs" separator="/" />
          </div>
        </div>
      </ComponentCard>

      <ComponentCard
        title="Atajos, Command Palette y Split Button"
        desc="Accesos rápidos de teclado y acciones compuestas."
      >
        <div class="space-y-4">
          <div
            class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-800"
          >
            <div class="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <Search class="h-4 w-4 text-brand-500" />
              <span>Búsqueda global rápida</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center gap-1">
                <BaseKbd>Ctrl</BaseKbd> + <BaseKbd>K</BaseKbd>
              </span>
              <BaseButton size="sm" variant="outline" @click="openCommandPalette">
                Probar
              </BaseButton>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <BaseSplitButton
              label="Exportar CSV"
              :items="exportSplitItems"
              @click="handleExportCsv"
              @select="handleSplitSelect"
            />
            <BaseSplitButton
              label="Acciones"
              variant="outline"
              size="sm"
              :items="secondarySplitItems"
              @click="toast.info('Acción principal ejecutada')"
              @select="handleSplitSelect"
            />
          </div>
        </div>
      </ComponentCard>
    </div>

    <!-- Real Paginated Catalog + Segmented View + Skeleton -->
    <ComponentCard
      title="Paginación Interactiva con Vista Dual y Skeleton"
      desc="Cambia entre vista de tarjetas o lista, navega páginas reales o simula carga."
    >
      <template #header>
        <div class="flex flex-wrap items-center gap-3">
          <BaseSwitch v-model="isLoading" size="sm" label="Simular carga" />
          <BaseSegmentedControl v-model="viewMode" :options="viewOptions" size="sm" />
        </div>
      </template>

      <div class="space-y-4">
        <TableSkeleton v-if="isLoading" :rows="4" :columns="4" />

        <!-- Cards View -->
        <div
          v-else-if="viewMode === 'cards'"
          class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div
            v-for="item in paginatedAssets"
            :key="item.code"
            class="flex flex-col justify-between gap-3 rounded-xl border border-gray-200 bg-gray-50/50 p-4 transition-colors hover:border-brand-300 dark:border-gray-800 dark:bg-white/[0.02] dark:hover:border-brand-700"
          >
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <div
                  class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
                >
                  <Server class="h-4 w-4" />
                </div>
                <div>
                  <p class="text-sm font-semibold text-gray-800 dark:text-white/90">
                    {{ item.name }}
                  </p>
                  <span class="font-mono text-[11px] text-gray-400">{{ item.code }}</span>
                </div>
              </div>
              <BaseBadge :color="statusBadgeColor(item.status)" variant="light" size="sm">
                {{ item.status }}
              </BaseBadge>
            </div>
            <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>{{ item.zone }}</span>
              <span>{{ item.owner }}</span>
            </div>
          </div>
        </div>

        <!-- List View -->
        <div
          v-else
          class="divide-y divide-gray-100 overflow-hidden rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800"
        >
          <div
            v-for="item in paginatedAssets"
            :key="item.code"
            class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm"
          >
            <div class="flex items-center gap-3">
              <Server class="h-4 w-4 text-gray-400" />
              <span class="font-mono text-xs text-gray-400">{{ item.code }}</span>
              <span class="font-medium text-gray-800 dark:text-white/90">{{ item.name }}</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs text-gray-500 dark:text-gray-400">{{ item.zone }}</span>
              <BaseBadge :color="statusBadgeColor(item.status)" variant="light" size="sm">
                {{ item.status }}
              </BaseBadge>
            </div>
          </div>
        </div>

        <BasePagination
          v-model:current-page="currentPage"
          :total-pages="totalPages"
          :total-items="catalogAssets.length"
          :per-page="perPage"
        />
      </div>
    </ComponentCard>

    <!-- Avatar Groups, Copy to Clipboard & Lightbox -->
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <ComponentCard title="Avatar Groups" desc="Equipos apilados con indicador +N.">
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500 dark:text-gray-400"
              >Infraestructura</span
            >
            <BaseAvatarGroup :avatars="teamAvatars" :max="4" size="small" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500 dark:text-gray-400">Soporte TI</span>
            <BaseAvatarGroup :avatars="teamAvatars.slice(1)" :max="3" size="small" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-xs font-medium text-gray-500 dark:text-gray-400">Tamaño mediano</span>
            <BaseAvatarGroup :avatars="teamAvatars" :max="3" size="medium" />
          </div>
        </div>
      </ComponentCard>

      <ComponentCard title="Copy to Clipboard" desc="Copiado rápido con feedback visual.">
        <div class="space-y-2.5">
          <div
            v-for="snippet in copySnippets"
            :key="snippet.label"
            class="flex items-center justify-between gap-2 rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-2 dark:border-gray-800 dark:bg-gray-900/60"
          >
            <div class="flex min-w-0 items-center gap-2">
              <component :is="snippet.icon" class="h-3.5 w-3.5 shrink-0 text-gray-400" />
              <code class="truncate text-xs text-gray-700 dark:text-gray-300">
                {{ snippet.value }}
              </code>
            </div>
            <BaseCopyButton
              :text="snippet.value"
              label="Copiar"
              copied-label="Listo"
              @copied="toast.success(`Copiado: ${snippet.label}`)"
            />
          </div>
        </div>
      </ComponentCard>

      <ComponentCard title="Image Lightbox" desc="Haz clic para abrir vista completa.">
        <div class="grid grid-cols-3 gap-2.5">
          <button
            v-for="(img, idx) in galleryImages"
            :key="img.src"
            type="button"
            class="group relative overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800"
            @click="openLightbox(idx)"
          >
            <img
              :src="img.src"
              :alt="img.caption"
              class="h-24 w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
            <span
              class="absolute inset-0 flex items-center justify-center bg-gray-900/0 text-white opacity-0 transition-all group-hover:bg-gray-900/35 group-hover:opacity-100"
            >
              <Maximize2 class="h-4 w-4" />
            </span>
          </button>
        </div>
      </ComponentCard>
    </div>

    <BaseLightbox
      v-model:is-open="lightboxOpen"
      v-model:current-index="lightboxIndex"
      :images="galleryImages"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Folder,
  Hash,
  Home,
  Key,
  LayoutGrid,
  List,
  Maximize2,
  Search,
  Server,
  Terminal,
} from '@lucide/vue'
import BaseAvatarGroup, { type AvatarGroupItem } from '@/components/base/BaseAvatarGroup.vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseBreadcrumb, { type BreadcrumbItem } from '@/components/base/BaseBreadcrumb.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCopyButton from '@/components/base/BaseCopyButton.vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import BaseLightbox, { type LightboxImage } from '@/components/base/BaseLightbox.vue'
import BasePagination from '@/components/base/BasePagination.vue'
import BaseSegmentedControl from '@/components/base/BaseSegmentedControl.vue'
import BaseSplitButton, { type SplitButtonItem } from '@/components/base/BaseSplitButton.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import TableSkeleton from '@/components/shared/TableSkeleton.vue'
import { useCommandPalette } from '@/composables/useCommandPalette'
import { useTableExport } from '@/composables/useTableExport'
import { useToast } from '@/composables/useToast'

const toast = useToast()
const { open: openCommandPalette } = useCommandPalette()
const { exportToCsv } = useTableExport()

// Breadcrumbs
const iconBreadcrumbs: BreadcrumbItem[] = [
  { label: 'Inicio', to: '/', icon: Home },
  { label: 'UI Elements', to: '/alerts', icon: Folder },
  { label: 'Navigation & Utilities', icon: Server },
]

const simpleBreadcrumbs: BreadcrumbItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Inventario TI', to: '/interactive-map' },
  { label: 'Almacén Central' },
]

// Split button
const exportSplitItems: SplitButtonItem[] = [
  { key: 'csv', label: 'Descargar CSV' },
  { key: 'json', label: 'Copiar JSON' },
]

const secondarySplitItems: SplitButtonItem[] = [
  { key: 'refresh', label: 'Recargar datos' },
  { key: 'archive', label: 'Archivar lote', danger: true },
]

// Real paginated catalog
const viewMode = ref('cards')
const isLoading = ref(false)
const currentPage = ref(1)
const perPage = 6

const viewOptions = [
  { value: 'cards', label: 'Tarjetas', icon: LayoutGrid },
  { value: 'list', label: 'Lista', icon: List },
]

const catalogAssets = [
  {
    code: 'INV-LPT-01',
    name: 'ThinkPad X1 Carbon',
    zone: 'Zona A',
    owner: 'Carlos P.',
    status: 'Disponible',
  },
  {
    code: 'INV-SRV-01',
    name: 'Dell PowerEdge R750',
    zone: 'Zona B',
    owner: 'Luis G.',
    status: 'Asignado',
  },
  {
    code: 'INV-NET-02',
    name: 'Cisco Catalyst 48P',
    zone: 'Zona B',
    owner: 'Ana T.',
    status: 'Asignado',
  },
  {
    code: 'INV-WS-04',
    name: 'Workstation CAD 3D',
    zone: 'Zona C',
    owner: 'María S.',
    status: 'Mantenimiento',
  },
  {
    code: 'INV-MON-08',
    name: 'Dell UltraSharp 27"',
    zone: 'Zona A',
    owner: 'Soporte TI',
    status: 'Disponible',
  },
  {
    code: 'INV-UPS-03',
    name: 'APC Smart-UPS 3000',
    zone: 'Zona B',
    owner: 'Infraestructura',
    status: 'Asignado',
  },
  {
    code: 'INV-LPT-09',
    name: 'MacBook Pro 14 M3',
    zone: 'Zona A',
    owner: 'Jorge R.',
    status: 'Asignado',
  },
  {
    code: 'INV-NAS-02',
    name: 'Synology RackStation',
    zone: 'Zona B',
    owner: 'Backups',
    status: 'Disponible',
  },
  {
    code: 'INV-PRT-05',
    name: 'HP LaserJet Pro',
    zone: 'Zona D',
    owner: 'Oficina',
    status: 'Mantenimiento',
  },
  {
    code: 'INV-CAM-11',
    name: 'Cámara IP PoE 4K',
    zone: 'Zona D',
    owner: 'Seguridad',
    status: 'Disponible',
  },
  { code: 'INV-FW-01', name: 'FortiGate 100F', zone: 'Zona B', owner: 'Redes', status: 'Asignado' },
  {
    code: 'INV-TAB-06',
    name: 'iPad Air Inventario',
    zone: 'Zona A',
    owner: 'Almacén',
    status: 'Disponible',
  },
]

const totalPages = computed(() => Math.ceil(catalogAssets.length / perPage))
const paginatedAssets = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return catalogAssets.slice(start, start + perPage)
})

const statusBadgeColor = (status: string) => {
  if (status === 'Disponible') return 'success'
  if (status === 'Mantenimiento') return 'warning'
  return 'primary'
}

const handleExportCsv = () => {
  exportToCsv(
    catalogAssets,
    [
      { key: 'code', label: 'Código' },
      { key: 'name', label: 'Equipo' },
      { key: 'zone', label: 'Zona' },
      { key: 'owner', label: 'Responsable' },
      { key: 'status', label: 'Estado' },
    ],
    'catalogo-activos.csv',
  )
  toast.success('Catálogo exportado a catalogo-activos.csv')
}

const handleSplitSelect = (key: string) => {
  if (key === 'csv') {
    handleExportCsv()
  } else if (key === 'json') {
    navigator.clipboard?.writeText(JSON.stringify(catalogAssets, null, 2))
    toast.success('JSON copiado al portapapeles')
  } else {
    toast.info(`Acción ejecutada: ${key}`)
  }
}

// Team Avatars
const teamAvatars: AvatarGroupItem[] = [
  { src: '/images/user/user-01.jpg', alt: 'Carlos Pérez', status: 'online' },
  { src: '/images/user/user-02.jpg', alt: 'Ana Torres', status: 'online' },
  { src: '/images/user/user-03.jpg', alt: 'Luis Gómez', status: 'busy' },
  { src: '/images/user/user-04.jpg', alt: 'María Silva', status: 'offline' },
  { src: '/images/user/user-05.jpg', alt: 'Jorge Ruiz' },
  { src: '/images/user/user-06.jpg', alt: 'Sofía Castro' },
]

// Copy snippets
const copySnippets = [
  { label: 'Código activo', value: 'INV-SRV-2026-001', icon: Hash },
  { label: 'Token API', value: 'ta_live_9f8a7b6c5d4e', icon: Key },
  { label: 'Comando CLI', value: 'php artisan migrate --seed', icon: Terminal },
]

// Lightbox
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
