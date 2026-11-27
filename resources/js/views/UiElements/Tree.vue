<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <TreeDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import TreeDemo from '@/components/demos/tree/TreeDemo.vue'

const currentPageTitle = ref('Tree')
</script>
