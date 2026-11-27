<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <div class="space-y-5 sm:space-y-6">
      <ComponentCard title="Success Alert">
        <BaseAlert
          variant="success"
          title="Success Message"
          message="Be cautious when performing this action."
          :show-link="true"
          link-href="/"
          link-text="Learn more"
        />
        <BaseAlert
          variant="success"
          title="Success Message"
          message="Be cautious when performing this action."
          :show-link="false"
        />
      </ComponentCard>
      <ComponentCard title="Warning Alert">
        <BaseAlert
          variant="warning"
          title="Warning Message"
          message="Be cautious when performing this action."
          :show-link="true"
          link-href="/"
          link-text="Learn more"
        />
        <BaseAlert
          variant="warning"
          title="Warning Message"
          message="Be cautious when performing this action."
          :show-link="false"
        />
      </ComponentCard>
      <ComponentCard title="Error Alert">
        <BaseAlert
          variant="error"
          title="Error Message"
          message="Be cautious when performing this action."
          :show-link="true"
          link-href="/"
          link-text="Learn more"
        />
        <BaseAlert
          variant="error"
          title="Error Message"
          message="Be cautious when performing this action."
          :show-link="false"
        />
      </ComponentCard>
      <ComponentCard title="Info Alert">
        <BaseAlert
          variant="info"
          title="Info Message"
          message="Be cautious when performing this action."
          :show-link="true"
          link-href="/"
          link-text="Learn more"
        />
        <BaseAlert
          variant="info"
          title="Info Message"
          message="Be cautious when performing this action."
          :show-link="false"
        />
      </ComponentCard>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import BaseAlert from '@/components/base/BaseAlert.vue'

const currentPageTitle = ref('Alerts')
</script>
