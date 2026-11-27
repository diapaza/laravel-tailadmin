<template>
  <div
    ref="viewerRootRef"
    :class="[
      'flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-950',
      className,
    ]"
  >
    <!-- Toolbar -->
    <div
      class="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 bg-white px-4 py-2.5 dark:border-gray-800 dark:bg-gray-900"
    >
      <!-- Pagination -->
      <div class="flex items-center gap-1.5">
        <BaseButton
          size="sm"
          variant="outline"
          :disabled="currentPage <= 1 || loading"
          @click="prevPage"
        >
          ‹ Prev
        </BaseButton>
        <span class="px-2 text-theme-xs font-medium text-gray-600 dark:text-gray-300">
          Page
          <strong class="text-gray-900 dark:text-white">{{ totalPages ? currentPage : 0 }}</strong>
          /
          {{ totalPages }}
        </span>
        <BaseButton
          size="sm"
          variant="outline"
          :disabled="currentPage >= totalPages || loading"
          @click="nextPage"
        >
          Next ›
        </BaseButton>
      </div>

      <!-- Zoom & Rotate -->
      <div class="flex flex-wrap items-center gap-1.5">
        <div
          class="inline-flex items-center rounded-lg border border-gray-200 dark:border-gray-700"
        >
          <button
            type="button"
            class="px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
            title="Zoom Out"
            @click="zoomOut"
          >
            −
          </button>
          <button
            type="button"
            class="border-x border-gray-200 px-2.5 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-white/5"
            title="Reset Zoom"
            @click="resetZoom"
          >
            {{ Math.round(scale * 100) }}%
          </button>
          <button
            type="button"
            class="px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5"
            title="Zoom In"
            @click="zoomIn"
          >
            +
          </button>
        </div>

        <BaseButton
          size="sm"
          variant="outline"
          :disabled="loading || totalPages === 0"
          @click="rotateRight"
        >
          Rotate
        </BaseButton>
        <BaseButton size="sm" variant="outline" :disabled="!downloadUrl" @click="handleDownload">
          Download
        </BaseButton>
        <BaseButton size="sm" variant="outline" @click="toggleFullscreen">
          {{ isFullscreen ? 'Exit' : 'Fullscreen' }}
        </BaseButton>
      </div>
    </div>

    <!-- Viewport -->
    <div
      class="relative flex flex-1 items-start justify-center overflow-auto p-6 custom-scrollbar"
      :style="{ minHeight: `${height}px`, maxHeight: isFullscreen ? 'none' : `${height + 140}px` }"
    >
      <div v-if="loading" class="flex h-full min-h-[300px] items-center justify-center">
        <BaseProgressSpinner size="lg" label="Loading PDF document..." />
      </div>

      <div
        v-else-if="error"
        class="flex min-h-[260px] flex-col items-center justify-center text-center"
      >
        <p class="text-sm font-semibold text-error-600 dark:text-error-400">Failed to load PDF</p>
        <p class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
          {{ error }}
        </p>
      </div>

      <canvas v-else ref="canvasRef" class="rounded-md bg-white shadow-theme-lg" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseProgressSpinner from './BaseProgressSpinner.vue'
import { usePdfViewer } from '@/composables/usePdfViewer'

const props = withDefaults(
  defineProps<{
    src?: string
    file?: File | null
    fileName?: string
    height?: number
    className?: string
  }>(),
  {
    src: '',
    file: null,
    fileName: 'document.pdf',
    height: 520,
    className: '',
  },
)

const viewerRootRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const isFullscreen = ref(false)
const objectUrl = ref<string | null>(null)

const {
  currentPage,
  totalPages,
  scale,
  rotation,
  loading,
  error,
  loadDocument,
  renderPage,
  nextPage,
  prevPage,
  zoomIn,
  zoomOut,
  resetZoom,
  rotateRight,
} = usePdfViewer()

const downloadUrl = computed(() => objectUrl.value || props.src || '')

const revokeObjectUrl = () => {
  if (objectUrl.value) {
    URL.revokeObjectURL(objectUrl.value)
    objectUrl.value = null
  }
}

const loadActiveSource = async () => {
  revokeObjectUrl()
  if (props.file) {
    objectUrl.value = URL.createObjectURL(props.file)
    await loadDocument(props.file)
  } else if (props.src) {
    await loadDocument(props.src)
  }
  await nextTick()
  await renderPage(canvasRef.value)
}

watch([() => props.src, () => props.file], () => {
  void loadActiveSource()
})

watch([currentPage, scale, rotation], async () => {
  await nextTick()
  await renderPage(canvasRef.value)
})

const handleDownload = () => {
  if (!downloadUrl.value) return
  const link = document.createElement('a')
  link.href = downloadUrl.value
  link.download = props.file?.name || props.fileName
  link.click()
}

const toggleFullscreen = async () => {
  if (!viewerRootRef.value) return
  if (!document.fullscreenElement) {
    await viewerRootRef.value.requestFullscreen()
  } else {
    await document.exitFullscreen()
  }
}

const onFullscreenChange = () => {
  isFullscreen.value = Boolean(document.fullscreenElement)
}

onMounted(() => {
  document.addEventListener('fullscreenchange', onFullscreenChange)
  void loadActiveSource()
})

onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  revokeObjectUrl()
})
</script>
