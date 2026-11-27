import { computed, ref } from 'vue'

export type CanvasMapShape = 'rect' | 'circle' | 'zone'

export interface CanvasMapItem {
  id: string
  label: string
  shape: CanvasMapShape
  x: number
  y: number
  width: number
  height: number
  rotation: number
  fill: string
  stroke?: string
  locked?: boolean
  category?: string
  code?: string
  status?: string
  assignedTo?: string
}

const MAX_HISTORY = 50
const MIN_SCALE = 0.25
const MAX_SCALE = 3

const cloneItems = (list: CanvasMapItem[]): CanvasMapItem[] => list.map((item) => ({ ...item }))

export function useCanvasMap(initialItems: CanvasMapItem[] = []) {
  const items = ref<CanvasMapItem[]>(cloneItems(initialItems))
  const selectedId = ref<string | null>(null)
  const scale = ref(1)
  const stagePos = ref({ x: 0, y: 0 })
  const showGrid = ref(true)
  const snapToGrid = ref(true)
  const gridSize = ref(20)

  const history = ref<CanvasMapItem[][]>([cloneItems(initialItems)])
  const historyIndex = ref(0)

  const selectedItem = computed(
    () => items.value.find((item) => item.id === selectedId.value) ?? null,
  )

  const canUndo = computed(() => historyIndex.value > 0)
  const canRedo = computed(() => historyIndex.value < history.value.length - 1)

  const pushHistory = () => {
    const sliced = history.value.slice(0, historyIndex.value + 1)
    sliced.push(cloneItems(items.value))
    if (sliced.length > MAX_HISTORY) {
      sliced.shift()
    }
    history.value = sliced
    historyIndex.value = sliced.length - 1
  }

  const snap = (value: number) =>
    snapToGrid.value ? Math.round(value / gridSize.value) * gridSize.value : Math.round(value)

  const addItem = (partial: Partial<CanvasMapItem> & Pick<CanvasMapItem, 'label' | 'shape'>) => {
    const id = `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const isCircle = partial.shape === 'circle'
    const isZone = partial.shape === 'zone'

    const newItem: CanvasMapItem = {
      id,
      label: partial.label,
      shape: partial.shape,
      x: snap(partial.x ?? 120 + (items.value.length % 6) * 30),
      y: snap(partial.y ?? 100 + (items.value.length % 5) * 30),
      width: partial.width ?? (isZone ? 220 : isCircle ? 80 : 120),
      height: partial.height ?? (isZone ? 140 : isCircle ? 80 : 72),
      rotation: partial.rotation ?? 0,
      fill: partial.fill ?? (isZone ? '#465fff' : isCircle ? '#12b76a' : '#0ba5ec'),
      stroke: partial.stroke,
      locked: partial.locked ?? false,
      category: partial.category,
      code: partial.code,
      status: partial.status,
      assignedTo: partial.assignedTo,
    }

    items.value = [...items.value, newItem]
    selectedId.value = id
    pushHistory()
    return newItem
  }

  const updateItem = (id: string, patch: Partial<CanvasMapItem>, recordHistory = true) => {
    let changed = false
    items.value = items.value.map((item) => {
      if (item.id !== id) return item
      changed = true
      return { ...item, ...patch }
    })
    if (changed && recordHistory) {
      pushHistory()
    }
  }

  const removeItem = (id: string) => {
    items.value = items.value.filter((item) => item.id !== id)
    if (selectedId.value === id) {
      selectedId.value = null
    }
    pushHistory()
  }

  const duplicateItem = (id: string) => {
    const source = items.value.find((item) => item.id === id)
    if (!source) return null
    return addItem({
      ...source,
      label: `${source.label} (Copy)`,
      x: source.x + gridSize.value * 2,
      y: source.y + gridSize.value * 2,
      locked: false,
    })
  }

  const clearAll = () => {
    if (items.value.length === 0) return
    items.value = []
    selectedId.value = null
    pushHistory()
  }

  const undo = () => {
    if (!canUndo.value) return
    historyIndex.value -= 1
    items.value = cloneItems(history.value[historyIndex.value])
    if (selectedId.value && !items.value.some((i) => i.id === selectedId.value)) {
      selectedId.value = null
    }
  }

  const redo = () => {
    if (!canRedo.value) return
    historyIndex.value += 1
    items.value = cloneItems(history.value[historyIndex.value])
  }

  const setScale = (nextScale: number) => {
    scale.value = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(nextScale.toFixed(2))))
  }

  const zoomIn = () => setScale(scale.value * 1.2)
  const zoomOut = () => setScale(scale.value / 1.2)

  const resetView = () => {
    scale.value = 1
    stagePos.value = { x: 0, y: 0 }
  }

  const exportJSON = () => JSON.stringify(items.value, null, 2)

  const importJSON = (raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw)
      if (!Array.isArray(parsed)) return false
      items.value = cloneItems(parsed)
      selectedId.value = null
      pushHistory()
      return true
    } catch {
      return false
    }
  }

  return {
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
    clearAll,
    undo,
    redo,
    setScale,
    zoomIn,
    zoomOut,
    resetView,
    exportJSON,
    importJSON,
  }
}
