<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <TimelineDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import TimelineDemo from '@/components/demos/timeline/TimelineDemo.vue'

const currentPageTitle = ref('Timeline')
</script>
