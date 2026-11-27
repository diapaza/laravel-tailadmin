<template>
  <div
    ref="containerRef"
    tabindex="0"
    :class="[
      'relative w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-50 focus:outline-hidden dark:border-gray-800 dark:bg-gray-950',
      className,
    ]"
    :style="{ height: `${height}px` }"
    @keydown="onKeyDown"
  >
    <div ref="stageContainerRef" class="h-full w-full" />

    <!-- Subtle hint overlay -->
    <div
      class="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-white/85 px-2.5 py-1 text-[11px] font-medium text-gray-500 shadow-theme-xs backdrop-blur-xs dark:bg-gray-900/85 dark:text-gray-400"
    >
      Scroll: Zoom · Drag empty space: Pan · Click object: Move / Resize / Rotate
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Konva from 'konva'
import type { CanvasMapItem } from '@/composables/useCanvasMap'

const props = withDefaults(
  defineProps<{
    items: CanvasMapItem[]
    selectedId?: string | null
    scale?: number
    stagePos?: { x: number; y: number }
    showGrid?: boolean
    snapToGrid?: boolean
    gridSize?: number
    height?: number
    className?: string
  }>(),
  {
    selectedId: null,
    scale: 1,
    stagePos: () => ({ x: 0, y: 0 }),
    showGrid: true,
    snapToGrid: true,
    gridSize: 20,
    height: 540,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:selectedId', id: string | null): void
  (e: 'update:scale', scale: number): void
  (e: 'update:stagePos', pos: { x: number; y: number }): void
  (e: 'update-item', payload: { id: string; patch: Partial<CanvasMapItem> }): void
  (e: 'delete-selected'): void
  (e: 'undo'): void
  (e: 'redo'): void
}>()

const containerRef = ref<HTMLElement | null>(null)
const stageContainerRef = ref<HTMLDivElement | null>(null)

let stage: Konva.Stage | null = null
let gridLayer: Konva.Layer | null = null
let itemsLayer: Konva.Layer | null = null
let transformer: Konva.Transformer | null = null
let resizeObserver: ResizeObserver | null = null
let themeObserver: MutationObserver | null = null

const nodeMap = new Map<string, Konva.Group>()

const snapValue = (val: number) =>
  props.snapToGrid ? Math.round(val / props.gridSize) * props.gridSize : Math.round(val)

const isDarkMode = () => document.documentElement.classList.contains('dark')

const drawGrid = () => {
  if (!stage || !gridLayer) return
  gridLayer.destroyChildren()

  if (!props.showGrid) {
    gridLayer.batchDraw()
    return
  }

  const width = stage.width()
  const height = stage.height()
  const scaleVal = stage.scaleX() || 1
  const posX = stage.x()
  const posY = stage.y()
  const step = props.gridSize

  const startX = Math.floor(-posX / scaleVal / step) * step - step * 2
  const endX = Math.ceil((width - posX) / scaleVal / step) * step + step * 2
  const startY = Math.floor(-posY / scaleVal / step) * step - step * 2
  const endY = Math.ceil((height - posY) / scaleVal / step) * step + step * 2

  const strokeColor = isDarkMode() ? '#1f2937' : '#e4e7ec'
  const majorStroke = isDarkMode() ? '#334155' : '#d0d5dd'

  for (let x = startX; x <= endX; x += step) {
    const isMajor = x % (step * 5) === 0
    gridLayer.add(
      new Konva.Line({
        points: [x, startY, x, endY],
        stroke: isMajor ? majorStroke : strokeColor,
        strokeWidth: (isMajor ? 1 : 0.6) / scaleVal,
        listening: false,
      }),
    )
  }

  for (let y = startY; y <= endY; y += step) {
    const isMajor = y % (step * 5) === 0
    gridLayer.add(
      new Konva.Line({
        points: [startX, y, endX, y],
        stroke: isMajor ? majorStroke : strokeColor,
        strokeWidth: (isMajor ? 1 : 0.6) / scaleVal,
        listening: false,
      }),
    )
  }

  gridLayer.batchDraw()
}

const syncTransformer = () => {
  if (!transformer || !itemsLayer) return
  if (!props.selectedId) {
    transformer.nodes([])
    itemsLayer.batchDraw()
    return
  }

  const item = props.items.find((i) => i.id === props.selectedId)
  const group = nodeMap.get(props.selectedId)
  if (!item || !group || item.locked) {
    transformer.nodes([])
  } else {
    transformer.nodes([group])
  }
  itemsLayer.batchDraw()
}

const buildItemNode = (item: CanvasMapItem): Konva.Group => {
  const group = new Konva.Group({
    id: item.id,
    x: item.x,
    y: item.y,
    width: item.width,
    height: item.height,
    rotation: item.rotation,
    draggable: !item.locked,
  })

  if (item.shape === 'circle') {
    const radiusX = item.width / 2
    const radiusY = item.height / 2
    group.add(
      new Konva.Ellipse({
        x: radiusX,
        y: radiusY,
        radiusX,
        radiusY,
        fill: item.fill,
        stroke: item.stroke ?? '#ffffff',
        strokeWidth: 2,
        shadowColor: 'rgba(16, 24, 40, 0.14)',
        shadowBlur: 8,
        shadowOffsetY: 3,
      }),
    )
  } else if (item.shape === 'zone') {
    group.add(
      new Konva.Rect({
        width: item.width,
        height: item.height,
        fill: `${item.fill}22`,
        stroke: item.stroke ?? item.fill,
        strokeWidth: 2,
        dash: [8, 4],
        cornerRadius: 12,
      }),
    )
  } else {
    group.add(
      new Konva.Rect({
        width: item.width,
        height: item.height,
        fill: item.fill,
        stroke: item.stroke ?? '#ffffff',
        strokeWidth: 1.5,
        cornerRadius: 10,
        shadowColor: 'rgba(16, 24, 40, 0.14)',
        shadowBlur: 8,
        shadowOffsetY: 3,
      }),
    )
  }

  const labelText = item.locked ? `🔒 ${item.label}` : item.label
  const displayText = item.code && item.shape !== 'zone' ? `${labelText}\n${item.code}` : labelText
  const textNode = new Konva.Text({
    text: displayText,
    width: item.width,
    height: item.shape === 'zone' ? 28 : item.height,
    x: 0,
    y: item.shape === 'zone' ? 8 : 0,
    align: 'center',
    verticalAlign: item.shape === 'zone' ? 'top' : 'middle',
    fontFamily: 'Outfit, sans-serif',
    fontSize: item.shape === 'zone' ? 13 : 12,
    fontStyle: '600',
    lineHeight: 1.35,
    fill: item.shape === 'zone' ? (isDarkMode() ? '#e5eef9' : '#1d2939') : '#ffffff',
    padding: 6,
    listening: false,
  })
  group.add(textNode)

  if (item.status && item.shape !== 'zone') {
    const statusDotColors: Record<string, string> = {
      Disponible: '#12b76a',
      Asignado: '#0ba5ec',
      Mantenimiento: '#f79009',
      Baja: '#f04438',
    }
    group.add(
      new Konva.Circle({
        x: item.shape === 'circle' ? item.width - 14 : item.width - 10,
        y: item.shape === 'circle' ? 14 : 10,
        radius: 5,
        fill: statusDotColors[item.status] ?? '#98a2b3',
        stroke: '#ffffff',
        strokeWidth: 1.5,
        listening: false,
      }),
    )
  }

  group.on('mousedown touchstart', (e) => {
    e.cancelBubble = true
    emit('update:selectedId', item.id)
    containerRef.value?.focus()
  })

  group.on('dragend', () => {
    const nextX = snapValue(group.x())
    const nextY = snapValue(group.y())
    group.position({ x: nextX, y: nextY })
    emit('update-item', { id: item.id, patch: { x: nextX, y: nextY } })
  })

  group.on('transformend', () => {
    const scaleX = group.scaleX()
    const scaleY = group.scaleY()
    const nextWidth = Math.max(36, Math.round(item.width * scaleX))
    const nextHeight = Math.max(36, Math.round(item.height * scaleY))
    const nextX = snapValue(group.x())
    const nextY = snapValue(group.y())
    const nextRotation = Math.round(group.rotation())

    group.scaleX(1)
    group.scaleY(1)

    emit('update-item', {
      id: item.id,
      patch: {
        x: nextX,
        y: nextY,
        width: nextWidth,
        height: nextHeight,
        rotation: nextRotation,
      },
    })
  })

  return group
}

const renderItems = () => {
  if (!itemsLayer || !transformer) return

  for (const node of nodeMap.values()) {
    node.destroy()
  }
  nodeMap.clear()

  // Render zones first so objects always sit above zones
  const sorted = [...props.items].sort((a, b) => {
    if (a.shape === 'zone' && b.shape !== 'zone') return -1
    if (a.shape !== 'zone' && b.shape === 'zone') return 1
    return 0
  })

  for (const item of sorted) {
    const node = buildItemNode(item)
    nodeMap.set(item.id, node)
    itemsLayer.add(node)
  }

  transformer.moveToTop()
  syncTransformer()
  itemsLayer.batchDraw()
}

const initStage = () => {
  if (!stageContainerRef.value) return
  const width = stageContainerRef.value.clientWidth || 800

  stage = new Konva.Stage({
    container: stageContainerRef.value,
    width,
    height: props.height,
    draggable: true,
    x: props.stagePos.x,
    y: props.stagePos.y,
    scaleX: props.scale,
    scaleY: props.scale,
  })

  gridLayer = new Konva.Layer({ listening: false })
  itemsLayer = new Konva.Layer()

  transformer = new Konva.Transformer({
    rotateEnabled: true,
    borderStroke: '#465fff',
    borderStrokeWidth: 1.5,
    anchorStroke: '#465fff',
    anchorFill: '#ffffff',
    anchorSize: 8,
    anchorCornerRadius: 2,
    boundBoxFunc: (oldBox, newBox) => {
      if (Math.abs(newBox.width) < 36 || Math.abs(newBox.height) < 36) {
        return oldBox
      }
      return newBox
    },
  })

  itemsLayer.add(transformer)
  stage.add(gridLayer)
  stage.add(itemsLayer)

  stage.on('mousedown touchstart', (e) => {
    if (e.target === stage) {
      emit('update:selectedId', null)
      containerRef.value?.focus()
    }
  })

  stage.on('dragmove', () => {
    if (!stage) return
    drawGrid()
  })

  stage.on('dragend', (e) => {
    if (!stage || e.target !== stage) return
    emit('update:stagePos', { x: Math.round(stage.x()), y: Math.round(stage.y()) })
    drawGrid()
  })

  stage.on('wheel', (e) => {
    if (!stage) return
    e.evt.preventDefault()

    const oldScale = stage.scaleX()
    const pointer = stage.getPointerPosition()
    if (!pointer) return

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    }

    const direction = e.evt.deltaY > 0 ? -1 : 1
    const factor = 1.1
    const rawScale = direction > 0 ? oldScale * factor : oldScale / factor
    const nextScale = Math.min(3, Math.max(0.25, Number(rawScale.toFixed(2))))

    const nextPos = {
      x: Math.round(pointer.x - mousePointTo.x * nextScale),
      y: Math.round(pointer.y - mousePointTo.y * nextScale),
    }

    stage.scale({ x: nextScale, y: nextScale })
    stage.position(nextPos)
    drawGrid()
    stage.batchDraw()

    emit('update:scale', nextScale)
    emit('update:stagePos', nextPos)
  })

  drawGrid()
  renderItems()
}

const onKeyDown = (event: KeyboardEvent) => {
  if ((event.key === 'Delete' || event.key === 'Backspace') && props.selectedId) {
    event.preventDefault()
    emit('delete-selected')
  } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
    event.preventDefault()
    if (event.shiftKey) {
      emit('redo')
    } else {
      emit('undo')
    }
  } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'y') {
    event.preventDefault()
    emit('redo')
  }
}

const exportImage = (): string | null => {
  if (!stage || !transformer) return null
  const prevNodes = transformer.nodes()
  transformer.nodes([])
  itemsLayer?.batchDraw()
  const dataUrl = stage.toDataURL({ pixelRatio: 2 })
  transformer.nodes(prevNodes)
  itemsLayer?.batchDraw()
  return dataUrl
}

watch(() => props.items, renderItems, { deep: true })
watch(() => props.selectedId, syncTransformer)
watch(() => props.showGrid, drawGrid)
watch(() => props.gridSize, drawGrid)

watch(
  () => props.scale,
  (val) => {
    if (!stage || Math.abs(stage.scaleX() - val) < 0.001) return
    stage.scale({ x: val, y: val })
    drawGrid()
    stage.batchDraw()
  },
)

watch(
  () => props.stagePos,
  (pos) => {
    if (!stage) return
    if (Math.round(stage.x()) === pos.x && Math.round(stage.y()) === pos.y) return
    stage.position(pos)
    drawGrid()
    stage.batchDraw()
  },
  { deep: true },
)

onMounted(() => {
  initStage()

  if (stageContainerRef.value) {
    resizeObserver = new ResizeObserver((entries) => {
      if (!stage) return
      const width = entries[0]?.contentRect.width
      if (width && width > 0) {
        stage.width(width)
        drawGrid()
        stage.batchDraw()
      }
    })
    resizeObserver.observe(stageContainerRef.value)
  }

  themeObserver = new MutationObserver(() => {
    drawGrid()
    renderItems()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  })
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  themeObserver?.disconnect()
  stage?.destroy()
  stage = null
})

defineExpose({ exportImage })
</script>
