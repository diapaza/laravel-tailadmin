<template>
  <div>
    <ProfileSectionCard
      title="Personal Information"
      class-name="mb-6"
      @edit="isProfileInfoModal = true"
    >
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
        <KeyValueDisplay label="First Name" :value="profileData.firstName" />
        <KeyValueDisplay label="Last Name" :value="profileData.lastName" />
        <KeyValueDisplay label="Email address" :value="profileData.email" />
        <KeyValueDisplay label="Phone" :value="profileData.phone" />
        <KeyValueDisplay label="Bio" :value="profileData.bio" />
      </div>
    </ProfileSectionCard>

    <ProfileEditModal
      v-model:is-open="isProfileInfoModal"
      :initial-data="profileData"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import KeyValueDisplay from '@/components/shared/KeyValueDisplay.vue'
import ProfileSectionCard from '@/components/shared/ProfileSectionCard.vue'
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
