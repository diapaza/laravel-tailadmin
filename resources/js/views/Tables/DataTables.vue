<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <div class="space-y-5 sm:space-y-6">
      <ComponentCard title="Basic Data Table">
        <DataTableBasic />
      </ComponentCard>

      <ComponentCard title="Data Table with Filters">
        <DataTableFilter />
      </ComponentCard>

      <RecentOrders title="Data Table with Filter Bar & See All" />
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import DataTableBasic from '@/components/tables/data-tables/DataTableBasic.vue'
import DataTableFilter from '@/components/tables/data-tables/DataTableFilter.vue'
import RecentOrders from '@/components/ecommerce/RecentOrders.vue'

const currentPageTitle = ref('Data Tables')
</script>
