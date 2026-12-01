<template>
  <div>
    <!-- Compact icon button on mobile -->
    <button
      type="button"
      aria-label="Abrir búsqueda rápida"
      class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white md:hidden"
      @click="open"
    >
      <SearchIcon class="h-4 w-4 text-current" />
    </button>

    <!-- Full pill button on md+ -->
    <BaseButton
      variant="outline"
      size="sm"
      class-name="hidden md:inline-flex items-center gap-3 text-gray-500 dark:text-gray-400"
      @click="open"
    >
      <span class="inline-flex items-center gap-2">
        <SearchIcon class="h-3.5 w-3.5 text-current" />
        <span class="text-xs font-normal">Buscar...</span>
      </span>
      <BaseKbd>Ctrl+K</BaseKbd>
    </BaseButton>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import { SearchIcon } from '@/icons'
import { useCommandPalette } from '@/composables/useCommandPalette'

const { open } = useCommandPalette()
</script>
