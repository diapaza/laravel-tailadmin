<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <MeterGroupDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import MeterGroupDemo from '@/components/demos/progress/MeterGroupDemo.vue'

const currentPageTitle = ref('MeterGroup')
</script>
