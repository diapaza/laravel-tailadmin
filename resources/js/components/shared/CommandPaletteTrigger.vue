<template>
  <div class="flex items-center">
    <!-- Compact icon button on mobile (< md) -->
    <div class="md:hidden">
      <button
        type="button"
        aria-label="Abrir búsqueda rápida"
        class="header-icon-button"
        @click="open"
      >
        <SearchIcon class="h-4 w-4 text-current" />
      </button>
    </div>

    <!-- Full pill button on desktop (md+) -->
    <div class="hidden md:block">
      <BaseButton
        variant="outline"
        size="sm"
        class-name="gap-3 text-gray-500 dark:text-gray-400"
        @click="open"
      >
        <span class="inline-flex items-center gap-2">
          <SearchIcon class="h-3.5 w-3.5 text-current" />
          <span class="text-xs font-normal">Buscar...</span>
        </span>
        <BaseKbd>Ctrl+K</BaseKbd>
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import { SearchIcon } from '@/icons'
import { useCommandPalette } from '@/composables/useCommandPalette'

const { open } = useCommandPalette()
</script>
