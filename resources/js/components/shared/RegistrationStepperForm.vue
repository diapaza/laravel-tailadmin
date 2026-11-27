<template>
  <BaseCard
    title="Account Onboarding Wizard"
    description="Multi-step form with per-step validation and OTP verification."
  >
    <BaseStepper
      ref="stepperRef"
      v-model="currentStep"
      :steps="steps"
      :completed-steps="completedSteps"
      linear
    >
      <!-- Step 1: Account -->
      <template #step-account>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <BaseFormField label="Full Name" label-for="step-name" required :error="errors.fullName">
            <BaseInput
              id="step-name"
              v-model="form.fullName"
              placeholder="Elena Rostova"
              :state="errors.fullName ? 'error' : 'default'"
            />
          </BaseFormField>

          <BaseFormField label="Work Email" label-for="step-email" required :error="errors.email">
            <BaseInput
              id="step-email"
              v-model="form.email"
              type="email"
              placeholder="elena@company.com"
              :state="errors.email ? 'error' : 'default'"
            />
          </BaseFormField>
        </div>
      </template>

      <!-- Step 2: Workspace -->
      <template #step-workspace>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <BaseFormField
            label="Organization"
            label-for="step-org"
            required
            :error="errors.organization"
          >
            <BaseInput
              id="step-org"
              v-model="form.organization"
              placeholder="Acme Corp"
              :state="errors.organization ? 'error' : 'default'"
            />
          </BaseFormField>

          <BaseFormField label="Role" label-for="step-role" required :error="errors.role">
            <BaseSelect
              id="step-role"
              v-model="form.role"
              placeholder="Select role"
              :options="roleOptions"
              :state="errors.role ? 'error' : 'default'"
            />
          </BaseFormField>
        </div>
      </template>

      <!-- Step 3: OTP Verification -->
      <template #step-verify>
        <div class="flex flex-col items-center py-2 text-center">
          <p class="text-sm font-medium text-gray-800 dark:text-white/90">
            Enter the 6-digit verification code sent to
            <span class="text-brand-500">{{ form.email || 'your email' }}</span>
          </p>
          <p class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
            Use demo code <strong class="text-gray-800 dark:text-white/90">123456</strong> to
            continue.
          </p>

          <div class="mt-5">
            <BaseOtpInput
              v-model="form.otp"
              :length="6"
              :separator-after="3"
              :state="errors.otp ? 'error' : form.otp === '123456' ? 'success' : 'default'"
            />
          </div>

          <p v-if="errors.otp" class="mt-2 text-theme-xs text-error-500">
            {{ errors.otp }}
          </p>
        </div>
      </template>

      <!-- Step 4: Review -->
      <template #step-confirm>
        <div class="space-y-4">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <KeyValueDisplay label="Full Name" :value="form.fullName" />
            <KeyValueDisplay label="Work Email" :value="form.email" />
            <KeyValueDisplay label="Organization" :value="form.organization" />
            <KeyValueDisplay label="Role" :value="form.role" />
          </div>
          <div class="pt-2 text-gray-700 dark:text-gray-300">
            <BaseCheckbox
              v-model="form.acceptTerms"
              label="I confirm that the workspace details above are accurate."
            />
          </div>
          <p v-if="errors.acceptTerms" class="text-theme-xs text-error-500">
            {{ errors.acceptTerms }}
          </p>
        </div>
      </template>

      <template #footer="{ isFirst, isLast, prev }">
        <BaseButton size="sm" variant="outline" :disabled="isFirst" @click="prev">
          Back
        </BaseButton>
        <div class="flex items-center gap-2">
          <BaseButton size="sm" variant="outline" @click="resetWizard"> Reset </BaseButton>
          <BaseButton v-if="!isLast" size="sm" variant="primary" @click="handleNext">
            Continue
          </BaseButton>
          <BaseButton v-else size="sm" variant="primary" @click="handleFinish">
            Create Workspace
          </BaseButton>
        </div>
      </template>
    </BaseStepper>
  </BaseCard>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCard from '@/components/base/BaseCard.vue'
import BaseCheckbox from '@/components/base/BaseCheckbox.vue'
import BaseFormField from '@/components/base/BaseFormField.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseOtpInput from '@/components/base/BaseOtpInput.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseStepper, { type StepItem } from '@/components/base/BaseStepper.vue'
import KeyValueDisplay from '@/components/shared/KeyValueDisplay.vue'
import { CheckIcon, MailIcon, SettingsIcon, UserCircleIcon } from '@/icons'

const stepperRef = ref<InstanceType<typeof BaseStepper> | null>(null)
const currentStep = ref<string | number>('account')
const completedSteps = ref<Array<string | number>>([])

const steps: StepItem[] = [
  { value: 'account', title: 'Account', subtitle: 'Your details', icon: UserCircleIcon },
  { value: 'workspace', title: 'Workspace', subtitle: 'Team setup', icon: SettingsIcon },
  { value: 'verify', title: 'Verify', subtitle: 'OTP code', icon: MailIcon },
  { value: 'confirm', title: 'Confirm', subtitle: 'Review & launch', icon: CheckIcon },
]

const roleOptions = [
  { value: 'Admin', label: 'Administrator' },
  { value: 'Engineer', label: 'Software Engineer' },
  { value: 'Designer', label: 'Product Designer' },
  { value: 'Manager', label: 'Team Manager' },
]

const form = reactive({
  fullName: '',
  email: '',
  organization: '',
  role: '',
  otp: '',
  acceptTerms: false,
})

const errors = reactive({
  fullName: '',
  email: '',
  organization: '',
  role: '',
  otp: '',
  acceptTerms: '',
})

const clearErrors = () => {
  errors.fullName = ''
  errors.email = ''
  errors.organization = ''
  errors.role = ''
  errors.otp = ''
  errors.acceptTerms = ''
}

const validateCurrentStep = (): boolean => {
  clearErrors()
  if (currentStep.value === 'account') {
    if (!form.fullName.trim()) errors.fullName = 'Full name is required.'
    if (!form.email.includes('@')) errors.email = 'Enter a valid email address.'
    return !errors.fullName && !errors.email
  }
  if (currentStep.value === 'workspace') {
    if (!form.organization.trim()) errors.organization = 'Organization name is required.'
    if (!form.role) errors.role = 'Please select a role.'
    return !errors.organization && !errors.role
  }
  if (currentStep.value === 'verify') {
    if (form.otp !== '123456') {
      errors.otp = 'Invalid verification code. Please enter 123456.'
      return false
    }
    return true
  }
  return true
}

const handleNext = () => {
  if (!validateCurrentStep()) return
  if (!completedSteps.value.includes(currentStep.value)) {
    completedSteps.value.push(currentStep.value)
  }
  stepperRef.value?.next()
}

const handleFinish = () => {
  clearErrors()
  if (!form.acceptTerms) {
    errors.acceptTerms = 'You must confirm the details before creating the workspace.'
    return
  }
  if (!completedSteps.value.includes('confirm')) {
    completedSteps.value.push('confirm')
  }
  toast.success(`Workspace "${form.organization}" created for ${form.fullName}!`)
}

const resetWizard = () => {
  clearErrors()
  form.fullName = ''
  form.email = ''
  form.organization = ''
  form.role = ''
  form.otp = ''
  form.acceptTerms = false
  completedSteps.value = []
  currentStep.value = 'account'
}
</script>
