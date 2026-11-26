<template>
  <div>
    <div class="p-5 mb-6 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 class="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Personal Information
          </h4>
          <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
            <KeyValueDisplay label="First Name" :value="profileData.firstName" />
            <KeyValueDisplay label="Last Name" :value="profileData.lastName" />
            <KeyValueDisplay label="Email address" :value="profileData.email" />
            <KeyValueDisplay label="Phone" :value="profileData.phone" />
            <KeyValueDisplay label="Bio" :value="profileData.bio" />
          </div>
        </div>
        <button class="edit-button" @click="isProfileInfoModal = true">
          <EditIcon class="fill-current" />
          Edit
        </button>
      </div>
    </div>
    <ProfileEditModal
      v-model:is-open="isProfileInfoModal"
      :initial-data="profileData"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import EditIcon from '@/icons/EditIcon.vue'
import KeyValueDisplay from '@/components/shared/KeyValueDisplay.vue'
import ProfileEditModal, { type ProfileFormData } from './ProfileEditModal.vue'

const isProfileInfoModal = ref(false)

const profileData = reactive<ProfileFormData>({
  firstName: 'Musharof',
  lastName: 'Chowdhury',
  email: 'randomuser@pimjo.com',
  phone: '+09 363 398 46',
  bio: 'Team Manager',
  facebook: 'https://www.facebook.com/PimjoHQ',
  twitter: 'https://x.com/PimjoHQ',
  linkedin: 'https://www.linkedin.com/company/pimjo/posts/?feedView=all',
  instagram: 'https://instagram.com/PimjoHQ',
})

const handleSave = (data: ProfileFormData) => {
  Object.assign(profileData, data)
}
</script>
