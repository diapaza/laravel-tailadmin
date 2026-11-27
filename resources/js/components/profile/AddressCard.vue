<template>
  <div>
    <ProfileSectionCard title="Address" @edit="isProfileAddressModal = true">
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
        <KeyValueDisplay label="Country" :value="address.country" />
        <KeyValueDisplay label="City/State" :value="address.cityState" />
        <KeyValueDisplay label="Postal Code" :value="address.postalCode" />
        <KeyValueDisplay label="TAX ID" :value="address.taxId" />
      </div>
    </ProfileSectionCard>

    <BaseModal
      v-model:is-open="isProfileAddressModal"
      title="Edit Address"
      size="lg"
      content-class="rounded-3xl"
    >
      <template #body>
        <p class="mb-6 text-sm text-gray-500 dark:text-gray-400 lg:mb-7">
          Update your details to keep your profile up-to-date.
        </p>
        <div class="overflow-y-auto custom-scrollbar">
          <div class="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
            <div>
              <BaseLabel label="Country" />
              <BaseInput v-model="address.country" type="text" />
            </div>
            <div>
              <BaseLabel label="City/State" />
              <BaseInput v-model="address.cityState" type="text" />
            </div>
            <div>
              <BaseLabel label="Postal Code" />
              <BaseInput v-model="address.postalCode" type="text" />
            </div>
            <div>
              <BaseLabel label="TAX ID" />
              <BaseInput v-model="address.taxId" type="text" />
            </div>
          </div>
        </div>
      </template>
      <template #actions>
        <BaseButton variant="outline" @click="isProfileAddressModal = false"> Close </BaseButton>
        <BaseButton variant="primary" @click="saveProfile"> Save Changes </BaseButton>
      </template>
    </BaseModal>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import BaseModal from '@/components/base/BaseModal.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import KeyValueDisplay from '@/components/shared/KeyValueDisplay.vue'
import ProfileSectionCard from '@/components/shared/ProfileSectionCard.vue'

const isProfileAddressModal = ref(false)

const address = reactive({
  country: 'United States',
  cityState: 'Phoenix, Arizona, United States',
  postalCode: 'ERT 2489',
  taxId: 'AS4568384',
})

const saveProfile = () => {
  isProfileAddressModal.value = false
}
</script>
