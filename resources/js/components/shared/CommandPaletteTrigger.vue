<template>
  <BaseButton
    variant="outline"
    size="sm"
    class-name="hidden sm:inline-flex items-center gap-3 text-gray-500 dark:text-gray-400"
    @click="open"
  >
    <span class="inline-flex items-center gap-2">
      <SearchIcon class="h-3.5 w-3.5 fill-current" />
      <span class="text-xs font-normal">Buscar...</span>
    </span>
    <BaseKbd>Ctrl+K</BaseKbd>
  </BaseButton>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseKbd from '@/components/base/BaseKbd.vue'
import SearchIcon from '@/icons/SearchIcon.vue'
import { useCommandPalette } from '@/composables/useCommandPalette'

const { open } = useCommandPalette()
</script>
