<template>
  <div class="space-y-4">
    <!-- Inventory Summary Strip -->
    <div
      class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <div>
        <h3 class="text-sm font-semibold text-gray-800 dark:text-white/90">
          Almacén Central TI — Mapa de Inventario de Equipos de Cómputo
        </h3>
        <p class="text-theme-xs text-gray-500 dark:text-gray-400">
          Ubica, mueve, redimensiona y audita racks, estaciones, servidores y zonas del almacén.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <BaseBadge color="primary" size="sm"> Equipos: {{ inventoryStats.total }} </BaseBadge>
        <BaseBadge color="success" size="sm">
          Disponibles: {{ inventoryStats.available }}
        </BaseBadge>
        <BaseBadge color="info" size="sm"> Asignados: {{ inventoryStats.assigned }} </BaseBadge>
        <BaseBadge color="warning" size="sm">
          Mantenimiento: {{ inventoryStats.maintenance }}
        </BaseBadge>
      </div>
    </div>

    <CanvasMapToolbar
      :scale="scale"
      :show-grid="showGrid"
      :snap-to-grid="snapToGrid"
      :can-undo="canUndo"
      :can-redo="canRedo"
      @add-preset="handleAddPreset"
      @zoom-in="zoomIn"
      @zoom-out="zoomOut"
      @reset-view="resetView"
      @toggle-grid="showGrid = !showGrid"
      @toggle-snap="snapToGrid = !snapToGrid"
      @undo="undo"
      @redo="redo"
      @export-png="handleExportPng"
      @export-json="handleExportJson"
    />

    <div class="grid grid-cols-1 gap-4 xl:grid-cols-4">
      <div class="xl:col-span-3">
        <BaseCanvasMap
          ref="canvasRef"
          v-model:selected-id="selectedId"
          v-model:scale="scale"
          v-model:stage-pos="stagePos"
          :items="items"
          :show-grid="showGrid"
          :snap-to-grid="snapToGrid"
          :grid-size="gridSize"
          :height="560"
          @update-item="handleUpdateItem"
          @delete-selected="handleDeleteSelected"
          @undo="undo"
          @redo="redo"
        />
      </div>

      <div>
        <CanvasMapInspector
          :item="selectedItem"
          :total-count="items.length"
          @update="handleUpdateItem"
          @duplicate="handleDuplicate"
          @remove="handleRemove"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseCanvasMap from '@/components/base/BaseCanvasMap.vue'
import CanvasMapInspector from '@/components/shared/CanvasMapInspector.vue'
import CanvasMapToolbar from '@/components/shared/CanvasMapToolbar.vue'
import { useCanvasMap, type CanvasMapItem } from '@/composables/useCanvasMap'

const initialWarehousePlan: CanvasMapItem[] = [
  // Zonas del almacén
  {
    id: 'zone-laptops',
    label: 'Zona A — Laptops & Estaciones',
    shape: 'zone',
    x: 40,
    y: 40,
    width: 340,
    height: 230,
    rotation: 0,
    fill: '#465fff',
    category: 'Zona',
  },
  {
    id: 'zone-servers',
    label: 'Zona B — Servidores & Redes',
    shape: 'zone',
    x: 420,
    y: 40,
    width: 280,
    height: 230,
    rotation: 0,
    fill: '#12b76a',
    category: 'Zona',
  },
  {
    id: 'zone-monitors',
    label: 'Zona C — Monitores & Periféricos',
    shape: 'zone',
    x: 40,
    y: 300,
    width: 340,
    height: 200,
    rotation: 0,
    fill: '#0ba5ec',
    category: 'Zona',
  },
  {
    id: 'zone-lab',
    label: 'Zona D — Laboratorio & Soporte',
    shape: 'zone',
    x: 420,
    y: 300,
    width: 280,
    height: 200,
    rotation: 0,
    fill: '#f79009',
    category: 'Zona',
  },

  // Equipos de cómputo & Racks inventariados
  {
    id: 'eq-rack-lpt-1',
    label: 'Rack Laptops #01',
    code: 'INV-LPT-01',
    category: 'Rack Laptops',
    status: 'Disponible',
    assignedTo: 'Almacén TI',
    shape: 'rect',
    x: 60,
    y: 90,
    width: 140,
    height: 70,
    rotation: 0,
    fill: '#465fff',
  },
  {
    id: 'eq-rack-lpt-2',
    label: 'Rack Laptops #02',
    code: 'INV-LPT-02',
    category: 'Rack Laptops',
    status: 'Asignado',
    assignedTo: 'Equipo Ventas',
    shape: 'rect',
    x: 220,
    y: 90,
    width: 140,
    height: 70,
    rotation: 0,
    fill: '#465fff',
  },
  {
    id: 'eq-workstation-1',
    label: 'Workstation CAD',
    code: 'INV-WS-04',
    category: 'Workstation',
    status: 'Asignado',
    assignedTo: 'Ingeniería',
    shape: 'rect',
    x: 60,
    y: 180,
    width: 140,
    height: 68,
    rotation: 0,
    fill: '#7a5af8',
  },
  {
    id: 'eq-srv-1',
    label: 'Servidor SRV-01',
    code: 'INV-SRV-01',
    category: 'Servidor',
    status: 'Asignado',
    assignedTo: 'Infraestructura',
    shape: 'circle',
    x: 450,
    y: 95,
    width: 100,
    height: 100,
    rotation: 0,
    fill: '#12b76a',
  },
  {
    id: 'eq-switch-1',
    label: 'Switch Core 48P',
    code: 'INV-NET-02',
    category: 'Networking',
    status: 'Disponible',
    assignedTo: 'Redes',
    shape: 'circle',
    x: 575,
    y: 95,
    width: 100,
    height: 100,
    rotation: 0,
    fill: '#0ba5ec',
  },
  {
    id: 'eq-mon-1',
    label: 'Estante Monitores',
    code: 'INV-MON-08',
    category: 'Monitores 27"',
    status: 'Disponible',
    assignedTo: 'Almacén TI',
    shape: 'rect',
    x: 60,
    y: 360,
    width: 145,
    height: 72,
    rotation: 0,
    fill: '#0ba5ec',
  },
  {
    id: 'eq-periph-1',
    label: 'Rack Periféricos',
    code: 'INV-PER-12',
    category: 'Periféricos',
    status: 'Disponible',
    assignedTo: 'Almacén TI',
    shape: 'rect',
    x: 220,
    y: 360,
    width: 140,
    height: 72,
    rotation: 0,
    fill: '#475467',
  },
  {
    id: 'eq-lab-pc',
    label: 'Banco Pruebas #1',
    code: 'INV-LAB-03',
    category: 'Diagnóstico',
    status: 'Mantenimiento',
    assignedTo: 'Soporte Técnico',
    shape: 'rect',
    x: 450,
    y: 360,
    width: 210,
    height: 72,
    rotation: 0,
    fill: '#f79009',
  },
]

const canvasRef = ref<InstanceType<typeof BaseCanvasMap> | null>(null)

const {
  items,
  selectedId,
  selectedItem,
  scale,
  stagePos,
  showGrid,
  snapToGrid,
  gridSize,
  canUndo,
  canRedo,
  addItem,
  updateItem,
  removeItem,
  duplicateItem,
  undo,
  redo,
  zoomIn,
  zoomOut,
  resetView,
  exportJSON,
} = useCanvasMap(initialWarehousePlan)

const equipmentItems = computed(() => items.value.filter((i) => i.shape !== 'zone'))

const inventoryStats = computed(() => ({
  total: equipmentItems.value.length,
  available: equipmentItems.value.filter((i) => i.status === 'Disponible').length,
  assigned: equipmentItems.value.filter((i) => i.status === 'Asignado').length,
  maintenance: equipmentItems.value.filter((i) => i.status === 'Mantenimiento').length,
}))

const handleAddPreset = (presetKey: string) => {
  const num = String(equipmentItems.value.length + 1).padStart(2, '0')
  if (presetKey === 'rack') {
    addItem({
      label: `Rack Equipos #${num}`,
      code: `INV-RCK-${num}`,
      category: 'Rack',
      status: 'Disponible',
      assignedTo: 'Almacén TI',
      shape: 'rect',
      width: 140,
      height: 70,
      fill: '#465fff',
    })
  } else if (presetKey === 'pc') {
    addItem({
      label: `PC Estación #${num}`,
      code: `INV-PC-${num}`,
      category: 'Computadora',
      status: 'Disponible',
      assignedTo: 'Almacén TI',
      shape: 'rect',
      width: 130,
      height: 66,
      fill: '#0ba5ec',
    })
  } else if (presetKey === 'server') {
    addItem({
      label: `Servidor #${num}`,
      code: `INV-SRV-${num}`,
      category: 'Servidor',
      status: 'Disponible',
      assignedTo: 'Infraestructura',
      shape: 'circle',
      width: 96,
      height: 96,
      fill: '#12b76a',
    })
  } else {
    addItem({
      label: `Nueva Zona ${items.value.length + 1}`,
      category: 'Zona',
      shape: 'zone',
      width: 240,
      height: 160,
      fill: '#7a5af8',
    })
  }
  toast.success('Elemento agregado al plano del almacén')
}

const handleUpdateItem = ({ id, patch }: { id: string; patch: Partial<CanvasMapItem> }) => {
  updateItem(id, patch)
}

const handleDuplicate = (id: string) => {
  duplicateItem(id)
  toast.info('Equipo duplicado en el mapa')
}

const handleRemove = (id: string) => {
  removeItem(id)
  toast.error('Elemento eliminado del mapa')
}

const handleDeleteSelected = () => {
  if (!selectedId.value) return
  handleRemove(selectedId.value)
}

const handleExportPng = () => {
  const dataUrl = canvasRef.value?.exportImage()
  if (!dataUrl) return
  const link = document.createElement('a')
  link.download = 'almacen-inventario-ti.png'
  link.href = dataUrl
  link.click()
  toast.success('Plano exportado como PNG')
}

const handleExportJson = async () => {
  await navigator.clipboard.writeText(exportJSON())
  toast.success('Inventario JSON copiado al portapapeles')
}
</script>
