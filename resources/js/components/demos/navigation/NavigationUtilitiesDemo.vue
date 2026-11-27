<template>
  <div class="space-y-6">
    <ComponentCard title="Breadcrumb Dinámico Multinivel">
      <div class="space-y-3">
        <BaseBreadcrumb :items="breadcrumbItems" />
        <BaseBreadcrumb :items="breadcrumbItems" separator="›" />
      </div>
    </ComponentCard>

    <ComponentCard title="Paginación Independiente">
      <div class="space-y-4">
        <div
          class="rounded-lg border border-dashed border-gray-200 p-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-300"
        >
          Página activa: <strong class="text-brand-500">{{ currentPage }}</strong> de
          {{ totalPages }}
        </div>
        <BasePagination
          v-model:current-page="currentPage"
          :total-pages="totalPages"
          :total-items="115"
          :per-page="10"
        />
      </div>
    </ComponentCard>

    <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
      <ComponentCard title="Avatar Group">
        <div class="flex flex-wrap items-center gap-6">
          <BaseAvatarGroup :avatars="teamAvatars" :max="4" size="medium" />
          <BaseAvatarGroup :avatars="teamAvatars" :max="3" size="small" />
        </div>
      </ComponentCard>

      <ComponentCard title="Copy to Clipboard">
        <div
          class="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-gray-50 p-3 dark:bg-gray-800/60"
        >
          <code class="text-xs text-gray-700 dark:text-gray-300">INV-SRV-2026-001</code>
          <BaseCopyButton text="INV-SRV-2026-001" label="Copiar código" copied-label="¡Copiado!" />
        </div>
      </ComponentCard>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseAvatarGroup, { type AvatarGroupItem } from '@/components/base/BaseAvatarGroup.vue'
import BaseBreadcrumb, { type BreadcrumbItem } from '@/components/base/BaseBreadcrumb.vue'
import BaseCopyButton from '@/components/base/BaseCopyButton.vue'
import BasePagination from '@/components/base/BasePagination.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'

const currentPage = ref(1)
const totalPages = 12

const breadcrumbItems: BreadcrumbItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'UI Elements', to: '/alerts' },
  { label: 'Navegación y Utilidades' },
]

const teamAvatars: AvatarGroupItem[] = [
  { src: '/images/user/user-01.jpg', alt: 'Carlos Pérez', status: 'online' },
  { src: '/images/user/user-02.jpg', alt: 'Ana Torres', status: 'online' },
  { src: '/images/user/user-03.jpg', alt: 'Luis Gómez', status: 'busy' },
  { src: '/images/user/user-04.jpg', alt: 'María Silva', status: 'offline' },
  { src: '/images/user/user-05.jpg', alt: 'Jorge Ruiz' },
  { src: '/images/user/user-06.jpg', alt: 'Sofía Castro' },
]
</script>
