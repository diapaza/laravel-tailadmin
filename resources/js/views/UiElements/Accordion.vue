<template>
  <AdminLayout>
    <PageBreadcrumb page-title="Accordion" />
    <AccordionDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import AccordionDemo from '@/components/demos/accordion/AccordionDemo.vue'
</script>
