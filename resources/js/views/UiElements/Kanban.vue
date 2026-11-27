<template>
  <AdminLayout>
    <PageBreadcrumb page-title="Kanban Board" />
    <KanbanDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import KanbanDemo from '@/components/demos/kanban/KanbanDemo.vue'
</script>
