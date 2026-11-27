<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <PdfViewerDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import PdfViewerDemo from '@/components/demos/pdf/PdfViewerDemo.vue'

const currentPageTitle = ref('PDF Viewer')
</script>
