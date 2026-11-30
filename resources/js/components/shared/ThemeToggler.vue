<template>
  <button class="header-icon-button" @click.prevent="toggleTheme">
    <SunIcon class="hidden dark:block text-current" />
    <MoonIcon class="dark:hidden text-current" />
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { SunIcon } from '@/icons'
import { MoonIcon } from '@/icons'

const { toggleTheme } = useTheme()
</script>
