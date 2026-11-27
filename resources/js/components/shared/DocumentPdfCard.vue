<template>
  <BaseCard :title="title" :description="description">
    <template #header>
      <div class="flex flex-wrap items-center gap-2">
        <BaseBadge color="primary" size="sm">
          {{ activeFileName }}
        </BaseBadge>
        <BaseButton v-if="uploadedFile" size="sm" variant="outline" @click="clearUploaded">
          Back to Sample PDF
        </BaseButton>
      </div>
    </template>

    <div class="space-y-4">
      <div class="max-w-md">
        <BaseLabel label-for="pdf-upload-input" label="Open a local PDF file" />
        <BaseFileInput
          id="pdf-upload-input"
          :key="fileInputKey"
          accept="application/pdf"
          @update:model-value="onFileChange"
        />
      </div>

      <BasePdfViewer
        :src="uploadedFile ? '' : defaultSrc"
        :file="uploadedFile"
        :file-name="activeFileName"
      />
    </div>
  </BaseCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseFileInput from '@/components/base/BaseFileInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BasePdfViewer from '@/components/base/BasePdfViewer.vue'

const props = withDefaults(
  defineProps<{
    title?: string
    description?: string
    defaultSrc?: string
    defaultFileName?: string
  }>(),
  {
    title: 'Interactive PDF Document Viewer',
    description: 'Browse pages, zoom, rotate, download, or preview any local PDF file.',
    defaultSrc: '/docs/sample.pdf',
    defaultFileName: 'sample.pdf',
  },
)

const uploadedFile = ref<File | null>(null)
const fileInputKey = ref(0)

const activeFileName = computed(() => uploadedFile.value?.name || props.defaultFileName)

const onFileChange = (value: File | File[] | null) => {
  if (value instanceof File) {
    uploadedFile.value = value
  } else if (Array.isArray(value) && value[0]) {
    uploadedFile.value = value[0]
  } else {
    uploadedFile.value = null
  }
}

const clearUploaded = () => {
  uploadedFile.value = null
  fileInputKey.value += 1
}
</script>
