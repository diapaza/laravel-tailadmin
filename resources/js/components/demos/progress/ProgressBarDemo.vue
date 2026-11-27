<template>
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
    <ComponentCard title="Sizes & Label Positions">
      <div class="space-y-5">
        <BaseProgressBar :value="45" size="sm" show-value label-position="outside" />
        <BaseProgressBar
          :value="68"
          size="md"
          show-value
          label-position="top"
          label="Upload Progress"
        />
        <BaseProgressBar :value="82" size="lg" show-value label-position="inside" />
      </div>
    </ComponentCard>

    <ComponentCard title="Semantic Colors">
      <div class="space-y-4">
        <BaseProgressBar :value="75" color="primary" show-value />
        <BaseProgressBar :value="90" color="success" show-value />
        <BaseProgressBar :value="55" color="warning" show-value />
        <BaseProgressBar :value="35" color="error" show-value />
        <BaseProgressBar :value="60" color="info" show-value />
      </div>
    </ComponentCard>

    <ComponentCard title="Indeterminate & Striped">
      <div class="space-y-5">
        <div>
          <p class="mb-2 text-theme-xs font-medium text-gray-500 dark:text-gray-400">
            Indeterminate (Primary)
          </p>
          <BaseProgressBar mode="indeterminate" color="primary" size="md" />
        </div>
        <div>
          <p class="mb-2 text-theme-xs font-medium text-gray-500 dark:text-gray-400">
            Indeterminate (Info)
          </p>
          <BaseProgressBar mode="indeterminate" color="info" size="sm" />
        </div>
        <div>
          <p class="mb-2 text-theme-xs font-medium text-gray-500 dark:text-gray-400">
            Striped Determinate
          </p>
          <BaseProgressBar
            :value="72"
            color="success"
            size="lg"
            striped
            show-value
            label-position="inside"
          />
        </div>
      </div>
    </ComponentCard>

    <ComponentCard title="Interactive Progress">
      <div class="space-y-5">
        <BaseProgressBar
          :value="dynamicValue"
          :color="dynamicColor"
          size="lg"
          show-value
          label-position="top"
          label="Deployment Pipeline"
        />
        <div class="flex flex-wrap gap-2">
          <BaseButton size="sm" variant="outline" @click="adjust(-10)"> -10% </BaseButton>
          <BaseButton size="sm" variant="outline" @click="adjust(10)"> +10% </BaseButton>
          <BaseButton size="sm" variant="primary" @click="toggleSimulation">
            {{ isRunning ? 'Pause' : 'Simulate' }}
          </BaseButton>
          <BaseButton size="sm" variant="outline" @click="reset"> Reset </BaseButton>
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseProgressBar from '@/components/base/BaseProgressBar.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'

const dynamicValue = ref(40)
const isRunning = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const dynamicColor = computed<'primary' | 'success' | 'warning'>(() => {
  if (dynamicValue.value >= 100) return 'success'
  if (dynamicValue.value >= 70) return 'primary'
  return 'warning'
})

const adjust = (delta: number) => {
  dynamicValue.value = Math.min(100, Math.max(0, dynamicValue.value + delta))
}

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
  isRunning.value = false
}

const toggleSimulation = () => {
  if (isRunning.value) {
    stopTimer()
    return
  }
  if (dynamicValue.value >= 100) {
    dynamicValue.value = 0
  }
  isRunning.value = true
  timer = setInterval(() => {
    if (dynamicValue.value >= 100) {
      stopTimer()
      return
    }
    dynamicValue.value = Math.min(100, dynamicValue.value + 5)
  }, 200)
}

const reset = () => {
  stopTimer()
  dynamicValue.value = 0
}

onBeforeUnmount(stopTimer)
</script>
