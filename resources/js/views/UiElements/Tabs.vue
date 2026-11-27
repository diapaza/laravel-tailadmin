<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <TabsDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import TabsDemo from '@/components/demos/tabs/TabsDemo.vue'

const currentPageTitle = ref('Tabs')
</script>
