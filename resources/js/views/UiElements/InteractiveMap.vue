<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <InteractiveMapDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import InteractiveMapDemo from '@/components/demos/map/InteractiveMapDemo.vue'

const currentPageTitle = ref('Interactive Map 2D')
</script>
