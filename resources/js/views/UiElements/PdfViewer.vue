<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <DocumentPdfCard />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import DocumentPdfCard from '@/components/shared/DocumentPdfCard.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'

const currentPageTitle = ref('PDF Viewer')
</script>
