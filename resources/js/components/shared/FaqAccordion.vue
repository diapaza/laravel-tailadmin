<template>
  <BaseAccordion :items="items" :multiple="multiple" :default-open="defaultOpen">
    <template #item="{ item }">
      <p class="leading-relaxed">
        {{ item.content }}
      </p>
    </template>
  </BaseAccordion>
</template>

<script setup lang="ts">
import BaseAccordion, { type AccordionItem } from '@/components/base/BaseAccordion.vue'

withDefaults(
  defineProps<{
    items: AccordionItem[]
    multiple?: boolean
    defaultOpen?: string[]
  }>(),
  {
    multiple: false,
    defaultOpen: () => [],
  },
)
</script>
