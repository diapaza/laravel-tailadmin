<template>
  <router-link to="/" class="flex shrink-0 items-center lg:hidden">
    <img class="h-8 w-8 sm:hidden" src="/images/logo/logo-icon.svg" alt="Logo" />
    <img class="hidden h-7 w-auto sm:block dark:hidden" src="/images/logo/logo.svg" alt="Logo" />
    <img class="hidden h-7 w-auto dark:sm:block" src="/images/logo/logo-dark.svg" alt="Logo" />
  </router-link>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
