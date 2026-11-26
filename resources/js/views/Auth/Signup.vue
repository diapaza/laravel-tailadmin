<template>
  <AuthLayout title="Sign Up" description="Enter your email and password to sign up!">
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
      <BaseSocialButton provider="google" label="Sign up with Google" />
      <BaseSocialButton provider="x" label="Sign up with X" />
    </div>

    <BaseDivider />

    <form @submit.prevent="handleSubmit">
      <div class="space-y-5">
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <BaseFormField label="First Name" label-for="fname" required class="sm:col-span-1">
            <BaseInput
              id="fname"
              v-model="firstName"
              type="text"
              name="fname"
              placeholder="Enter your first name"
            />
          </BaseFormField>
          <BaseFormField label="Last Name" label-for="lname" required class="sm:col-span-1">
            <BaseInput
              id="lname"
              v-model="lastName"
              type="text"
              name="lname"
              placeholder="Enter your last name"
            />
          </BaseFormField>
        </div>

        <BaseFormField label="Email" label-for="email" required>
          <BaseInput
            id="email"
            v-model="email"
            type="email"
            name="email"
            placeholder="Enter your email"
          />
        </BaseFormField>

        <BaseFormField label="Password" label-for="password" required>
          <BasePasswordInput id="password" v-model="password" placeholder="Enter your password" />
        </BaseFormField>

        <div>
          <BaseCheckbox v-model="agreeToTerms">
            <p class="inline-block font-normal text-gray-500 dark:text-gray-400">
              By creating an account means you agree to the
              <span class="text-gray-800 dark:text-white/90">Terms and Conditions,</span>
              and our
              <span class="text-gray-800 dark:text-white">Privacy Policy</span>
            </p>
          </BaseCheckbox>
        </div>

        <BaseButton type="submit" variant="primary" class="w-full"> Sign Up </BaseButton>
      </div>
    </form>

    <div class="mt-5">
      <p class="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
        Already have an account?
        <router-link to="/signin" class="text-brand-500 hover:text-brand-600 dark:text-brand-400">
          Sign In
        </router-link>
      </p>
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import BaseSocialButton from '@/components/base/BaseSocialButton.vue'
import BaseDivider from '@/components/base/BaseDivider.vue'
import BaseFormField from '@/components/base/BaseFormField.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BasePasswordInput from '@/components/base/BasePasswordInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCheckbox from '@/components/base/BaseCheckbox.vue'

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const agreeToTerms = ref(false)

const handleSubmit = () => {
  // TODO: Implement sign-up logic
}
</script>
