<template>
  <button class="header-icon-button" @click.prevent="toggleTheme">
    <SunIcon class="hidden dark:block fill-current" />
    <MoonIcon class="dark:hidden fill-current" />
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import SunIcon from '@/icons/SunIcon.vue'
import MoonIcon from '@/icons/MoonIcon.vue'

const { toggleTheme } = useTheme()
</script>
