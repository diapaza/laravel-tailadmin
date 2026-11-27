<template>
  <div
    :class="[
      'relative w-full overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-800 dark:bg-gray-950',
      className,
    ]"
    :style="{ height: `${height}px` }"
  >
    <div
      v-if="isLoading && viewerUrl"
      class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-gray-100/80 dark:bg-gray-950/80"
    >
      <BaseProgressSpinner size="lg" label="Loading PDF viewer..." />
    </div>

    <iframe
      v-if="viewerUrl"
      :key="viewerUrl"
      :src="viewerUrl"
      :title="fileName"
      class="h-full w-full border-0"
      allow="fullscreen"
      @load="isLoading = false"
    />

    <div
      v-else
      class="flex h-full flex-col items-center justify-center p-6 text-center text-sm text-gray-500 dark:text-gray-400"
    >
      No PDF document selected.
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import BaseProgressSpinner from './BaseProgressSpinner.vue'

const props = withDefaults(
  defineProps<{
    src?: string
    file?: File | null
    fileName?: string
    viewerPath?: string
    initialZoom?: 'auto' | 'page-actual' | 'page-fit' | 'page-width'
    height?: number
    className?: string
  }>(),
  {
    src: '',
    file: null,
    fileName: 'document.pdf',
    viewerPath: '/pdfjs/web/viewer.html',
    initialZoom: 'page-width',
    height: 680,
    className: '',
  },
)

const isLoading = ref(true)
const objectUrl = ref<string | null>(null)

const revokeObjectUrl = () => {
  if (objectUrl.value) {
    URL.revokeObjectURL(objectUrl.value)
    objectUrl.value = null
  }
}

watch(
  () => props.file,
  (nextFile) => {
    revokeObjectUrl()
    if (nextFile) {
      objectUrl.value = URL.createObjectURL(nextFile)
    }
  },
  { immediate: true },
)

const activeFileUrl = computed(() => objectUrl.value || props.src || '')

const viewerUrl = computed(() => {
  if (!activeFileUrl.value) return ''
  const params = new URLSearchParams({ file: activeFileUrl.value })
  return `${props.viewerPath}?${params.toString()}#zoom=${props.initialZoom}`
})

watch(viewerUrl, () => {
  isLoading.value = Boolean(viewerUrl.value)
})

onBeforeUnmount(revokeObjectUrl)
</script>
