<template>
  <div class="space-y-4">
    <CanvasMapToolbar
      :scale="scale"
      :show-grid="showGrid"
      :snap-to-grid="snapToGrid"
      :can-undo="canUndo"
      :can-redo="canRedo"
      @add="handleAdd"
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
          :height="540"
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
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseCanvasMap from '@/components/base/BaseCanvasMap.vue'
import CanvasMapInspector from '@/components/shared/CanvasMapInspector.vue'
import CanvasMapToolbar from '@/components/shared/CanvasMapToolbar.vue'
import { useCanvasMap, type CanvasMapItem, type CanvasMapShape } from '@/composables/useCanvasMap'

const initialFloorPlan: CanvasMapItem[] = [
  {
    id: 'zone-eng',
    label: 'Engineering Zone',
    shape: 'zone',
    x: 40,
    y: 40,
    width: 340,
    height: 220,
    rotation: 0,
    fill: '#465fff',
  },
  {
    id: 'zone-meeting',
    label: 'Meeting Area',
    shape: 'zone',
    x: 420,
    y: 40,
    width: 240,
    height: 220,
    rotation: 0,
    fill: '#12b76a',
  },
  {
    id: 'desk-1',
    label: 'Desk A1',
    shape: 'rect',
    x: 60,
    y: 100,
    width: 130,
    height: 64,
    rotation: 0,
    fill: '#0ba5ec',
  },
  {
    id: 'desk-2',
    label: 'Desk A2',
    shape: 'rect',
    x: 220,
    y: 100,
    width: 130,
    height: 64,
    rotation: 0,
    fill: '#0ba5ec',
  },
  {
    id: 'desk-3',
    label: 'Desk B1',
    shape: 'rect',
    x: 60,
    y: 180,
    width: 130,
    height: 64,
    rotation: 0,
    fill: '#7a5af8',
  },
  {
    id: 'table-round',
    label: 'Table 1',
    shape: 'circle',
    x: 490,
    y: 110,
    width: 100,
    height: 100,
    rotation: 0,
    fill: '#12b76a',
  },
  {
    id: 'reception',
    label: 'Reception',
    shape: 'rect',
    x: 220,
    y: 320,
    width: 220,
    height: 70,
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
} = useCanvasMap(initialFloorPlan)

const handleAdd = (shape: CanvasMapShape) => {
  const labels: Record<CanvasMapShape, string> = {
    rect: `Desk ${items.value.length + 1}`,
    circle: `Table ${items.value.length + 1}`,
    zone: `Zone ${items.value.length + 1}`,
  }
  addItem({ label: labels[shape], shape })
  toast.success(`Added ${labels[shape]}`)
}

const handleUpdateItem = ({ id, patch }: { id: string; patch: Partial<CanvasMapItem> }) => {
  updateItem(id, patch)
}

const handleDuplicate = (id: string) => {
  duplicateItem(id)
  toast.info('Object duplicated')
}

const handleRemove = (id: string) => {
  removeItem(id)
  toast.error('Object removed')
}

const handleDeleteSelected = () => {
  if (!selectedId.value) return
  handleRemove(selectedId.value)
}

const handleExportPng = () => {
  const dataUrl = canvasRef.value?.exportImage()
  if (!dataUrl) return
  const link = document.createElement('a')
  link.download = 'interactive-map-2d.png'
  link.href = dataUrl
  link.click()
  toast.success('Map exported as PNG')
}

const handleExportJson = async () => {
  await navigator.clipboard.writeText(exportJSON())
  toast.success('Map JSON copied to clipboard')
}
</script>
