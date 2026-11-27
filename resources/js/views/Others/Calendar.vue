<template>
  <AdminLayout>
    <PageBreadcrumb page-title="Calendar" />
    <CalendarDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import CalendarDemo from '@/components/demos/calendar/CalendarDemo.vue'
</script>
