<template>
  <div
    class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-3.5 dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <div class="flex flex-1 flex-wrap items-center gap-3">
      <div class="w-full sm:w-64">
        <BaseInput
          :model-value="search"
          type="text"
          :placeholder="searchPlaceholder"
          class-name="h-10"
          @update:model-value="emit('update:search', String($event))"
        >
          <template #prepend>
            <SearchIcon class="h-4 w-4 fill-gray-400" />
          </template>
        </BaseInput>
      </div>

      <slot name="filters" />
    </div>

    <div class="flex items-center gap-3">
      <BaseBadge v-if="totalCount !== undefined" color="primary" variant="light" size="sm">
        {{ totalCount }} resultados
      </BaseBadge>

      <BaseButton v-if="hasActiveFilters" size="sm" variant="outline" @click="emit('clear')">
        Limpiar
      </BaseButton>

      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import SearchIcon from '@/icons/SearchIcon.vue'

withDefaults(
  defineProps<{
    search: string
    searchPlaceholder?: string
    totalCount?: number
    hasActiveFilters?: boolean
  }>(),
  {
    searchPlaceholder: 'Buscar...',
    totalCount: undefined,
    hasActiveFilters: false,
  },
)

const emit = defineEmits<{
  (e: 'update:search', value: string): void
  (e: 'clear'): void
}>()
</script>
