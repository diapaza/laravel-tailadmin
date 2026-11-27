<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <PickListDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import PickListDemo from '@/components/demos/picklist/PickListDemo.vue'

const currentPageTitle = ref('PickList')
</script>
