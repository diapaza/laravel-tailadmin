<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />

    <div class="space-y-8">
      <section class="space-y-4">
        <div>
          <h2 class="text-lg font-semibold text-gray-800 dark:text-white/90">ProgressBar</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            Process status indicator supporting determinate, indeterminate, and striped modes.
          </p>
        </div>
        <ProgressBarDemo />
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-lg font-semibold text-gray-800 dark:text-white/90">ProgressSpinner</h2>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            Circular process status indicator supporting both determinate and indeterminate modes.
          </p>
        </div>
        <ProgressSpinnerDemo />
      </section>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import ProgressBarDemo from '@/components/demos/progress/ProgressBarDemo.vue'
import ProgressSpinnerDemo from '@/components/demos/progress/ProgressSpinnerDemo.vue'

const currentPageTitle = ref('Progress')
</script>
