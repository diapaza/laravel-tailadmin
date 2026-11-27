import { onBeforeUnmount, ref, shallowRef } from 'vue'
import * as pdfjsLib from 'pdfjs-dist'
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist'

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

const MIN_SCALE = 0.5
const MAX_SCALE = 3

export function usePdfViewer() {
  const pdfDoc = shallowRef<PDFDocumentProxy | null>(null)
  const currentPage = ref(1)
  const totalPages = ref(0)
  const scale = ref(1.2)
  const rotation = ref(0)
  const loading = ref(false)
  const error = ref<string | null>(null)

  let activeRenderTask: RenderTask | null = null
  let activeLoadingTask: PDFDocumentLoadingTask | null = null

  const cancelRender = () => {
    if (activeRenderTask) {
      activeRenderTask.cancel()
      activeRenderTask = null
    }
  }

  const destroyDocument = async () => {
    cancelRender()
    pdfDoc.value = null
    if (activeLoadingTask) {
      await activeLoadingTask.destroy()
      activeLoadingTask = null
    }
  }

  const loadDocument = async (source: string | ArrayBuffer | Uint8Array | File) => {
    loading.value = true
    error.value = null
    await destroyDocument()

    try {
      let data: string | ArrayBuffer | Uint8Array = source as string | ArrayBuffer | Uint8Array
      if (source instanceof File) {
        data = await source.arrayBuffer()
      }

      const loadingTask =
        typeof data === 'string'
          ? pdfjsLib.getDocument({ url: data })
          : pdfjsLib.getDocument({ data })

      activeLoadingTask = loadingTask
      const doc = await loadingTask.promise
      pdfDoc.value = doc
      totalPages.value = doc.numPages
      currentPage.value = 1
      rotation.value = 0
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unable to load PDF document.'
      totalPages.value = 0
    } finally {
      loading.value = false
    }
  }

  const renderPage = async (canvas: HTMLCanvasElement | null) => {
    if (!pdfDoc.value || !canvas) return
    cancelRender()

    try {
      const page = await pdfDoc.value.getPage(currentPage.value)
      const viewport = page.getViewport({ scale: scale.value, rotation: rotation.value })
      const outputScale = window.devicePixelRatio || 1

      canvas.width = Math.floor(viewport.width * outputScale)
      canvas.height = Math.floor(viewport.height * outputScale)
      canvas.style.width = `${Math.floor(viewport.width)}px`
      canvas.style.height = `${Math.floor(viewport.height)}px`

      const context = canvas.getContext('2d')
      if (!context) return

      const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined
      const task = page.render({
        canvas,
        canvasContext: context,
        viewport,
        transform,
      })
      activeRenderTask = task
      await task.promise
      activeRenderTask = null
    } catch (err) {
      const name = err instanceof Error ? err.name : ''
      if (name !== 'RenderingCancelledException') {
        error.value = err instanceof Error ? err.message : 'Failed to render PDF page.'
      }
    }
  }

  const goToPage = (page: number) => {
    if (totalPages.value === 0) return
    currentPage.value = Math.min(Math.max(1, Math.round(page)), totalPages.value)
  }

  const nextPage = () => goToPage(currentPage.value + 1)
  const prevPage = () => goToPage(currentPage.value - 1)

  const setScale = (next: number) => {
    scale.value = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(next.toFixed(2))))
  }

  const zoomIn = () => setScale(scale.value + 0.2)
  const zoomOut = () => setScale(scale.value - 0.2)
  const resetZoom = () => setScale(1.2)

  const rotateRight = () => {
    rotation.value = (rotation.value + 90) % 360
  }

  onBeforeUnmount(() => {
    void destroyDocument()
  })

  return {
    currentPage,
    totalPages,
    scale,
    rotation,
    loading,
    error,
    loadDocument,
    renderPage,
    goToPage,
    nextPage,
    prevPage,
    zoomIn,
    zoomOut,
    resetZoom,
    rotateRight,
  }
}
