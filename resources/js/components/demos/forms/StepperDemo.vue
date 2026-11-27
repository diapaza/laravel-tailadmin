<template>
  <div class="space-y-6">
    <!-- Full Onboarding Wizard (Shared) -->
    <RegistrationStepperForm />

    <!-- Vertical Non-Linear Stepper -->
    <ComponentCard title="Vertical Non-Linear Stepper">
      <BaseStepper
        v-model="verticalStep"
        :steps="verticalSteps"
        orientation="vertical"
        :linear="false"
      >
        <template #step-shipping>
          <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">Shipping Address</h4>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            In non-linear mode, users can jump freely between any steps in any order.
          </p>
        </template>
        <template #step-payment>
          <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">Payment Method</h4>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Configure credit card, bank transfer, or invoice billing options here.
          </p>
        </template>
        <template #step-review>
          <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">Order Review</h4>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Verify items, shipping speed, and totals before placing the order.
          </p>
        </template>

        <template #footer="{ isFirst, isLast, prev, next }">
          <BaseButton size="sm" variant="outline" :disabled="isFirst" @click="prev">
            Previous
          </BaseButton>
          <BaseButton size="sm" variant="primary" :disabled="isLast" @click="next">
            Next Step
          </BaseButton>
        </template>
      </BaseStepper>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseStepper, { type StepItem } from '@/components/base/BaseStepper.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import RegistrationStepperForm from '@/components/shared/RegistrationStepperForm.vue'

const verticalStep = ref<string | number>('shipping')

const verticalSteps: StepItem[] = [
  { value: 'shipping', title: 'Shipping', subtitle: 'Delivery destination' },
  { value: 'payment', title: 'Payment', subtitle: 'Billing method' },
  { value: 'review', title: 'Review', subtitle: 'Final summary' },
]
</script>
