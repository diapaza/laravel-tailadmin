<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <div class="space-y-5 sm:space-y-6">
      <ComponentCard title="Primary Button">
        <div class="flex items-center gap-5">
          <BaseButton size="sm" variant="primary"> Button Text </BaseButton>
          <BaseButton size="md" variant="primary"> Button Text </BaseButton>
        </div>
      </ComponentCard>
      <ComponentCard title="Primary Button with Left Icon">
        <div class="flex items-center gap-5">
          <BaseButton size="sm" variant="primary" :start-icon="BoxIcon"> Button Text </BaseButton>
          <BaseButton size="md" variant="primary" :start-icon="BoxIcon"> Button Text </BaseButton>
        </div>
      </ComponentCard>
      <ComponentCard title="Primary Button with Right Icon">
        <div class="flex items-center gap-5">
          <BaseButton size="sm" variant="primary" :end-icon="BoxIcon"> Button Text </BaseButton>
          <BaseButton size="md" variant="primary" :end-icon="BoxIcon"> Button Text </BaseButton>
        </div>
      </ComponentCard>
      <ComponentCard title="Primary Button">
        <div class="flex items-center gap-5">
          <BaseButton size="sm" variant="outline"> Button Text </BaseButton>
          <BaseButton size="md" variant="outline"> Button Text </BaseButton>
        </div>
      </ComponentCard>
      <ComponentCard title="Primary Button with Left Icon">
        <div class="flex items-center gap-5">
          <BaseButton size="sm" variant="outline" :start-icon="BoxIcon"> Button Text </BaseButton>
          <BaseButton size="md" variant="outline" :start-icon="BoxIcon"> Button Text </BaseButton>
        </div>
      </ComponentCard>
      <ComponentCard title="Primary Button with Right Icon">
        <div class="flex items-center gap-5">
          <BaseButton size="sm" variant="outline" :end-icon="BoxIcon"> Button Text </BaseButton>
          <BaseButton size="md" variant="outline" :end-icon="BoxIcon"> Button Text </BaseButton>
        </div>
      </ComponentCard>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import { BoxIcon } from '@/icons'
const currentPageTitle = ref('Buttons')
</script>

<style></style>
