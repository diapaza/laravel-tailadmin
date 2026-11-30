<template>
  <Toaster
    position="bottom-right"
    :theme="isDarkMode ? 'dark' : 'light'"
    :close-button="true"
    :duration="4000"
    rich-colors
    :visible-toasts="6"
  />
</template>

<script setup lang="ts">
import { Toaster } from 'vue-sonner'
import { useTheme } from '@/composables/useTheme'

const { isDarkMode } = useTheme()
</script>
