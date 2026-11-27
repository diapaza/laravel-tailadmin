<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <ContextMenuDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import ContextMenuDemo from '@/components/demos/context-menu/ContextMenuDemo.vue'

const currentPageTitle = ref('ContextMenu')
</script>
