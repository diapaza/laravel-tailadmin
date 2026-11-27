<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <TreeTableDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import TreeTableDemo from '@/components/demos/tree/TreeTableDemo.vue'

const currentPageTitle = ref('TreeTable')
</script>
