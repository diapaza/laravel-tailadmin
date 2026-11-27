<template>
  <div class="space-y-6">
    <!-- Standard 6-digit OTP with separator -->
    <div>
      <BaseLabel label="Verification Code (6 digits, paste supported)" />
      <BaseOtpInput
        v-model="code"
        :length="6"
        :separator-after="3"
        :state="codeState"
        @complete="handleComplete"
      />
      <p class="mt-2 text-theme-xs text-gray-500 dark:text-gray-400">
        Entered value:
        <strong class="font-semibold text-gray-800 dark:text-white/90">{{ code || '—' }}</strong>
        <span class="ml-2 text-gray-400">(Try code 123456)</span>
      </p>
    </div>

    <!-- Masked 4-digit PIN -->
    <div>
      <BaseLabel label="Masked PIN (4 digits)" />
      <BaseOtpInput v-model="pin" :length="4" mask />
    </div>

    <!-- Alphanumeric & Disabled -->
    <div class="flex flex-wrap items-end gap-6">
      <div>
        <BaseLabel label="Alphanumeric (4 chars)" />
        <BaseOtpInput v-model="alphaCode" :length="4" type="alphanumeric" />
      </div>
      <div>
        <BaseLabel label="Disabled" disabled />
        <BaseOtpInput model-value="4821" :length="4" disabled />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseOtpInput from '@/components/base/BaseOtpInput.vue'

const code = ref('')
const pin = ref('')
const alphaCode = ref('A7K2')

const codeState = computed<'default' | 'success' | 'error'>(() => {
  if (code.value.length < 6) return 'default'
  return code.value === '123456' ? 'success' : 'error'
})

const handleComplete = (value: string) => {
  if (value === '123456') {
    toast.success('OTP verified successfully!')
  } else {
    toast.error('Invalid OTP code. Try 123456.')
  }
}
</script>
