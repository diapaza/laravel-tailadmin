<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <ComponentCard title="Indeterminate Sizes & Colors">
        <div class="flex flex-wrap items-center justify-around gap-6 py-2">
          <BaseProgressSpinner size="sm" color="primary" label="Small" />
          <BaseProgressSpinner size="md" color="info" label="Medium" />
          <BaseProgressSpinner size="lg" color="success" label="Large" />
          <BaseProgressSpinner size="xl" color="warning" label="XL" />
        </div>
      </ComponentCard>

      <ComponentCard title="Determinate Mode">
        <div class="flex flex-wrap items-center justify-around gap-6 py-2">
          <BaseProgressSpinner
            mode="determinate"
            :value="25"
            size="lg"
            color="error"
            show-value
            label="25%"
          />
          <BaseProgressSpinner
            mode="determinate"
            :value="50"
            size="lg"
            color="warning"
            show-value
            label="50%"
          />
          <BaseProgressSpinner
            mode="determinate"
            :value="75"
            size="lg"
            color="primary"
            show-value
            label="75%"
          />
          <BaseProgressSpinner
            mode="determinate"
            :value="100"
            size="lg"
            color="success"
            show-value
            label="Done"
          />
        </div>
      </ComponentCard>
    </div>

    <ComponentCard title="Process Status Composition (Shared)">
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ProcessStatusBanner
          title="Syncing database records..."
          subtitle="Connecting to remote replica"
          status-label="Running"
          mode="indeterminate"
          color="primary"
        />
        <ProcessStatusBanner
          title="Generating monthly report"
          subtitle="Exporting 1,240 invoices to PDF"
          :status-label="spinnerProgress >= 100 ? 'Completed' : 'In Progress'"
          mode="determinate"
          :value="spinnerProgress"
          :color="spinnerProgress >= 100 ? 'success' : 'info'"
        />
      </div>
      <div class="mt-4 flex flex-wrap gap-2">
        <BaseButton size="sm" variant="outline" @click="stepProgress(-15)"> -15% </BaseButton>
        <BaseButton size="sm" variant="outline" @click="stepProgress(15)"> +15% </BaseButton>
        <BaseButton size="sm" variant="primary" @click="spinnerProgress = 100">
          Complete
        </BaseButton>
        <BaseButton size="sm" variant="outline" @click="spinnerProgress = 35"> Reset </BaseButton>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseProgressSpinner from '@/components/base/BaseProgressSpinner.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import ProcessStatusBanner from '@/components/shared/ProcessStatusBanner.vue'

const spinnerProgress = ref(65)

const stepProgress = (delta: number) => {
  spinnerProgress.value = Math.min(100, Math.max(0, spinnerProgress.value + delta))
}
</script>
