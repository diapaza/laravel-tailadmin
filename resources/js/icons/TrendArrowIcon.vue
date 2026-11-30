<template>
  <ArrowUp
    v-if="direction === 'up'"
    :size="size"
    :class="color === 'red' ? 'text-error-600' : 'text-success-600'"
  />
  <ArrowDown v-else :size="size" :class="color === 'red' ? 'text-error-600' : 'text-success-600'" />
</template>

<script setup lang="ts">
import { ArrowDown, ArrowUp } from '@lucide/vue'

withDefaults(
  defineProps<{
    direction?: 'up' | 'down'
    color?: 'red' | 'green'
    size?: number
  }>(),
  {
    direction: 'up',
    color: undefined,
    size: 16,
  },
)
</script>
