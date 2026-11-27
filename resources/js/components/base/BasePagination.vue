<template>
  <nav
    aria-label="Pagination"
    :class="['flex flex-wrap items-center justify-between gap-3', className]"
  >
    <p v-if="totalItems !== undefined" class="text-sm text-gray-500 dark:text-gray-400">
      Mostrando
      <span class="font-medium text-gray-800 dark:text-white/90">{{ startItem }}</span>
      –
      <span class="font-medium text-gray-800 dark:text-white/90">{{ endItem }}</span>
      de
      <span class="font-medium text-gray-800 dark:text-white/90">{{ totalItems }}</span>
    </p>

    <div class="inline-flex items-center gap-1">
      <BaseButton
        size="sm"
        variant="outline"
        :disabled="currentPage <= 1"
        @click="goTo(currentPage - 1)"
      >
        Anterior
      </BaseButton>

      <template v-for="(item, idx) in visiblePages" :key="`${item}-${idx}`">
        <span v-if="item === '...'" class="px-2 text-sm text-gray-400 dark:text-gray-500"> … </span>
        <BaseButton
          v-else
          size="sm"
          :variant="item === currentPage ? 'primary' : 'outline'"
          class="min-w-9"
          @click="goTo(item)"
        >
          {{ item }}
        </BaseButton>
      </template>

      <BaseButton
        size="sm"
        variant="outline"
        :disabled="currentPage >= totalPages"
        @click="goTo(currentPage + 1)"
      >
        Siguiente
      </BaseButton>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'

const props = withDefaults(
  defineProps<{
    currentPage: number
    totalPages: number
    totalItems?: number
    perPage?: number
    className?: string
  }>(),
  {
    totalItems: undefined,
    perPage: 10,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:currentPage', page: number): void
}>()

const goTo = (page: number) => {
  if (page < 1 || page > props.totalPages || page === props.currentPage) return
  emit('update:currentPage', page)
}

const startItem = computed(() =>
  props.totalItems === 0 ? 0 : (props.currentPage - 1) * props.perPage + 1,
)

const endItem = computed(() =>
  props.totalItems !== undefined
    ? Math.min(props.currentPage * props.perPage, props.totalItems)
    : 0,
)

const visiblePages = computed<(number | '...')[]>(() => {
  const total = props.totalPages
  const current = props.currentPage
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const pages: (number | '...')[] = [1]
  if (current > 3) pages.push('...')

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  for (let p = start; p <= end; p++) pages.push(p)

  if (current < total - 2) pages.push('...')
  pages.push(total)
  return pages
})
</script>
