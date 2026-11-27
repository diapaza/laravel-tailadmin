<template>
  <div class="space-y-6">
    <!-- Email Input -->
    <div>
      <BaseLabel label="Email" />
      <BaseInputGroup>
        <template #prepend>
          <MailIcon class="fill-current" />
        </template>
        <BaseInput
          v-model="email"
          type="email"
          placeholder="info@gmail.com"
          class-name="h-full border-0 shadow-none focus:ring-0"
        />
      </BaseInputGroup>
    </div>

    <!-- Phone Input with Prepended Country Code -->
    <div>
      <BaseLabel label="Phone" />
      <BaseInputGroup>
        <template #prepend>
          <BaseSelect
            v-model="selectedCountry"
            :options="countryOptions"
            wrapper-class="w-20 -mx-3.5"
            class-name="h-full border-0 shadow-none focus:ring-0 px-3"
            @change="updatePhoneNumber"
          />
        </template>
        <BaseInput
          v-model="phoneNumber"
          type="tel"
          placeholder="+1 (555) 000-0000"
          class-name="h-full border-0 shadow-none focus:ring-0"
        />
      </BaseInputGroup>
    </div>

    <!-- Phone Input with Appended Country Code -->
    <div>
      <BaseLabel label="Phone" />
      <BaseInputGroup>
        <BaseInput
          v-model="phoneNumber2"
          type="tel"
          placeholder="+1 (555) 000-0000"
          class-name="h-full border-0 shadow-none focus:ring-0"
        />
        <template #append>
          <BaseSelect
            v-model="selectedCountry2"
            :options="countryOptions"
            wrapper-class="w-20 -mx-3.5"
            class-name="h-full border-0 shadow-none focus:ring-0 px-3"
            @change="updatePhoneNumber2"
          />
        </template>
      </BaseInputGroup>
    </div>

    <!-- URL Input -->
    <div>
      <BaseLabel label="URL" />
      <BaseInputGroup>
        <template #prepend>
          <span class="font-medium">http://</span>
        </template>
        <BaseInput
          v-model="url"
          type="url"
          placeholder="www.tailadmin.com"
          class-name="h-full border-0 shadow-none focus:ring-0"
        />
      </BaseInputGroup>
    </div>

    <!-- Website Input with Copy Button -->
    <div>
      <BaseLabel label="Website" />
      <BaseInputGroup>
        <BaseInput
          v-model="website"
          type="url"
          class-name="h-full border-0 shadow-none focus:ring-0"
        />
        <template #append>
          <button
            type="button"
            class="inline-flex cursor-pointer items-center gap-1.5 font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
            @click="copyWebsite"
          >
            <svg
              class="fill-current"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M6.58822 4.58398C6.58822 4.30784 6.81207 4.08398 7.08822 4.08398H15.4154C15.6915 4.08398 15.9154 4.30784 15.9154 4.58398L15.9154 12.9128C15.9154 13.189 15.6916 13.4128 15.4154 13.4128H7.08821C6.81207 13.4128 6.58822 13.189 6.58822 12.9128V4.58398ZM7.08822 2.58398C5.98365 2.58398 5.08822 3.47942 5.08822 4.58398V5.09416H4.58496C3.48039 5.09416 2.58496 5.98959 2.58496 7.09416V15.4161C2.58496 16.5207 3.48039 17.4161 4.58496 17.4161H12.9069C14.0115 17.4161 14.9069 16.5207 14.9069 15.4161L14.9069 14.9128H15.4154C16.52 14.9128 17.4154 14.0174 17.4154 12.9128L17.4154 4.58398C17.4154 3.47941 16.52 2.58398 15.4154 2.58398H7.08822ZM13.4069 14.9128H7.08821C5.98364 14.9128 5.08822 14.0174 5.08822 12.9128V6.59416H4.58496C4.30882 6.59416 4.08496 6.81801 4.08496 7.09416V15.4161C4.08496 15.6922 4.30882 15.9161 4.58496 15.9161H12.9069C13.183 15.9161 13.4069 15.6922 13.4069 15.4161L13.4069 14.9128Z"
              />
            </svg>
            <span>{{ copyText }}</span>
          </button>
        </template>
      </BaseInputGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseInputGroup from '@/components/base/BaseInputGroup.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import MailIcon from '@/icons/MailIcon.vue'
import type { SelectOption } from '@/composables/useSelect'

const email = ref('')
const selectedCountry = ref('US')
const selectedCountry2 = ref('US')
const phoneNumber = ref('')
const phoneNumber2 = ref('')
const url = ref('')
const website = ref('www.tailadmin.com')
const copyText = ref('Copy')

const countryCodes: Record<string, string> = {
  US: '+1',
  GB: '+44',
  CA: '+1',
  AU: '+61',
}

const countryOptions: SelectOption[] = Object.keys(countryCodes).map((country) => ({
  value: country,
  label: country,
}))

const updatePhoneNumber = () => {
  phoneNumber.value = countryCodes[selectedCountry.value] ?? ''
}

const updatePhoneNumber2 = () => {
  phoneNumber2.value = countryCodes[selectedCountry2.value] ?? ''
}

const copyWebsite = () => {
  navigator.clipboard.writeText(website.value)
  copyText.value = 'Copied!'
  setTimeout(() => {
    copyText.value = 'Copy'
  }, 2000)
}
</script>
