<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <StepperDemo />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import StepperDemo from '@/components/demos/forms/StepperDemo.vue'

const currentPageTitle = ref('Form Stepper')
</script>
