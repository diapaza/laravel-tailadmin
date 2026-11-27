<template>
  <div class="space-y-6">
    <!-- Email Input -->
    <div>
      <BaseLabel label="Email" />
      <BaseInputGroup :prepend-divider="false">
        <template #prepend>
          <MailIcon class="fill-current" />
        </template>
        <BaseInput
          v-model="email"
          type="email"
          placeholder="info@gmail.com"
          borderless
          class-name="pl-1"
        />
      </BaseInputGroup>
    </div>

    <!-- Phone Input with Prepended Country Code -->
    <div>
      <BaseLabel label="Phone" />
      <BaseInputGroup prepend-flush>
        <template #prepend>
          <BaseSelect
            v-model="selectedCountry"
            :options="countryOptions"
            borderless
            wrapper-class="w-20"
            dropdown-class="min-w-[88px]"
            @change="updatePhoneNumber"
          />
        </template>
        <BaseInput v-model="phoneNumber" type="tel" placeholder="+1 (555) 000-0000" borderless />
      </BaseInputGroup>
    </div>

    <!-- Phone Input with Appended Country Code -->
    <div>
      <BaseLabel label="Phone" />
      <BaseInputGroup append-flush>
        <BaseInput v-model="phoneNumber2" type="tel" placeholder="+1 (555) 000-0000" borderless />
        <template #append>
          <BaseSelect
            v-model="selectedCountry2"
            :options="countryOptions"
            borderless
            wrapper-class="w-20"
            dropdown-class="right-0 min-w-[88px]"
            @change="updatePhoneNumber2"
          />
        </template>
      </BaseInputGroup>
    </div>

    <!-- URL Input -->
    <div>
      <BaseLabel label="URL" />
      <BaseInputGroup :prepend-divider="false">
        <template #prepend>
          <span class="font-medium">http://</span>
        </template>
        <BaseInput
          v-model="url"
          type="url"
          placeholder="www.tailadmin.com"
          borderless
          class-name="pl-0.5"
        />
      </BaseInputGroup>
    </div>

    <!-- Website Input with Copy Button -->
    <div>
      <BaseLabel label="Website" />
      <BaseInputGroup append-flush>
        <BaseInput v-model="website" type="url" borderless />
        <template #append>
          <BaseCopyButton
            :text="website"
            label="Copy"
            copied-label="Copied!"
            variant="outline"
            class-name="h-full rounded-none border-0 shadow-none"
          />
        </template>
      </BaseInputGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseCopyButton from '@/components/base/BaseCopyButton.vue'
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
</script>
