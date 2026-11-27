<template>
  <div :class="['inline-flex items-center gap-1.5', className]">
    <div class="inline-flex items-center gap-1" @mouseleave="hovered = 0">
      <button
        v-for="star in max"
        :key="star"
        type="button"
        :disabled="readonly"
        :aria-label="`Rate ${star} out of ${max}`"
        :class="[
          'transition-transform duration-150 focus:outline-hidden',
          readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110',
        ]"
        @mouseenter="!readonly && (hovered = star)"
        @click="!readonly && selectStar(star)"
      >
        <svg
          :class="[
            sizeClasses[size],
            star <= displayValue
              ? 'fill-warning-400 text-warning-400'
              : 'fill-gray-200 text-gray-200 dark:fill-gray-700 dark:text-gray-700',
          ]"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
          />
        </svg>
      </button>
    </div>

    <span v-if="showScore" class="text-xs font-medium text-gray-500 dark:text-gray-400">
      {{ modelValue }} / {{ max }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

export interface BaseRatingProps {
  modelValue: number
  max?: number
  readonly?: boolean
  size?: 'sm' | 'md' | 'lg'
  showScore?: boolean
  className?: string
}

const props = withDefaults(defineProps<BaseRatingProps>(), {
  max: 5,
  readonly: false,
  size: 'md',
  showScore: false,
  className: '',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

const hovered = ref(0)
const displayValue = computed(() => hovered.value || props.modelValue)

const selectStar = (star: number) => {
  emit('update:modelValue', star === props.modelValue ? 0 : star)
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-7 w-7',
}
</script>
