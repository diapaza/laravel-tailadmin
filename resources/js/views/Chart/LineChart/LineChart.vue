<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <div class="space-y-5 sm:space-y-6">
      <ComponentCard title="Line Chart 1">
        <LineChartOne />
      </ComponentCard>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import LineChartOne from '@/components/charts/LineChart/LineChartOne.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import { ref } from 'vue'
const currentPageTitle = ref('Line Chart')
</script>
