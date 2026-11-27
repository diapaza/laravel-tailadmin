<template>
  <AdminLayout>
    <PageBreadcrumb page-title="Navigation & Utilities" />
    <NavigationUtilitiesDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import NavigationUtilitiesDemo from '@/components/demos/navigation/NavigationUtilitiesDemo.vue'
</script>
