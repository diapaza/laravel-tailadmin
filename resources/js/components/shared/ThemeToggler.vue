<template>
  <button
    class="header-icon-button !h-9 !w-9 lg:!h-11 lg:!w-11"
    aria-label="Cambiar tema"
    @click.prevent="toggleTheme"
  >
    <SunIcon class="hidden h-4 w-4 text-current dark:block lg:h-5 lg:w-5" />
    <MoonIcon class="h-4 w-4 text-current dark:hidden lg:h-5 lg:w-5" />
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { SunIcon } from '@/icons'
import { MoonIcon } from '@/icons'

const { toggleTheme } = useTheme()
</script>
