<template>
  <AdminLayout>
    <PageBreadcrumb page-title="Configuration" />
    <ConfigurationPanel />
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import ConfigurationPanel from '@/components/settings/ConfigurationPanel.vue'
</script>
