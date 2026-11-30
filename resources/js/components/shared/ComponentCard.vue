<template>
  <BaseCard :title="title" :description="desc" :card-class="className" content-class="space-y-5">
    <template v-if="$slots.header" #header>
      <slot name="header" />
    </template>
    <slot />
    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </BaseCard>
</template>

<script setup lang="ts">
import BaseCard from '@/components/base/BaseCard.vue'

interface Props {
  title: string
  className?: string
  desc?: string
}

defineProps<Props>()
</script>
