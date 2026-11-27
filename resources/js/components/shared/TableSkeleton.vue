<template>
  <div
    class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <div
      class="border-b border-gray-100 bg-gray-50/80 px-5 py-3.5 dark:border-gray-800 dark:bg-white/[0.02]"
    >
      <div class="grid gap-4" :style="gridStyle">
        <BaseSkeleton v-for="col in columns" :key="`h-${col}`" height="14px" width="70%" />
      </div>
    </div>

    <div class="divide-y divide-gray-100 dark:divide-gray-800">
      <div v-for="row in rows" :key="`r-${row}`" class="px-5 py-4">
        <div class="grid items-center gap-4" :style="gridStyle">
          <BaseSkeleton
            v-for="col in columns"
            :key="`c-${row}-${col}`"
            height="14px"
            :width="col === 1 ? '85%' : '60%'"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseSkeleton from '@/components/base/BaseSkeleton.vue'

const props = withDefaults(
  defineProps<{
    rows?: number
    columns?: number
  }>(),
  {
    rows: 4,
    columns: 4,
  },
)

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.columns}, minmax(0, 1fr))`,
}))
</script>
