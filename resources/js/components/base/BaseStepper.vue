<template>
  <div
    :class="[
      'w-full',
      orientation === 'vertical' ? 'flex flex-col gap-6 md:flex-row' : 'space-y-6',
      className,
    ]"
  >
    <!-- Step Headers -->
    <ol
      :class="[
        orientation === 'vertical'
          ? 'flex flex-col gap-2 md:w-64 md:shrink-0'
          : 'flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:gap-0',
      ]"
    >
      <li
        v-for="(step, idx) in steps"
        :key="step.value"
        :class="[
          'relative flex',
          orientation === 'vertical' ? 'items-start gap-3 pb-4 last:pb-0' : 'flex-1 items-center',
        ]"
      >
        <button
          type="button"
          :disabled="!canClickStep(idx, step)"
          :class="[
            'group flex items-center gap-3 text-left transition-opacity focus:outline-hidden',
            canClickStep(idx, step) ? 'cursor-pointer' : 'cursor-not-allowed opacity-60',
          ]"
          @click="goToIndex(idx)"
        >
          <!-- Circle indicator -->
          <span :class="getIndicatorClasses(idx, step)">
            <CheckIcon v-if="isCompleted(idx, step)" class="h-4 w-4 stroke-white" />
            <component :is="step.icon" v-else-if="step.icon" class="h-4 w-4" />
            <span v-else class="text-xs font-semibold">{{ idx + 1 }}</span>
          </span>

          <span class="min-w-0">
            <span
              :class="[
                'block text-sm font-semibold',
                idx === activeIndex
                  ? 'text-brand-600 dark:text-brand-400'
                  : isCompleted(idx, step)
                    ? 'text-gray-800 dark:text-white/90'
                    : 'text-gray-500 dark:text-gray-400',
              ]"
            >
              {{ step.title }}
            </span>
            <span v-if="step.subtitle" class="block text-theme-xs text-gray-400 dark:text-gray-500">
              {{ step.subtitle }}
            </span>
          </span>
        </button>

        <!-- Horizontal connector -->
        <div
          v-if="orientation === 'horizontal' && idx < steps.length - 1"
          :class="[
            'mx-3 hidden h-0.5 flex-1 transition-colors sm:block',
            isCompleted(idx, step) ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-800',
          ]"
        />

        <!-- Vertical connector -->
        <div
          v-if="orientation === 'vertical' && idx < steps.length - 1"
          :class="[
            'absolute left-[17px] top-10 bottom-1 w-0.5 transition-colors',
            isCompleted(idx, step) ? 'bg-brand-500' : 'bg-gray-200 dark:bg-gray-800',
          ]"
        />
      </li>
    </ol>

    <!-- Active Step Panel -->
    <div v-if="currentStep" class="min-w-0 flex-1">
      <div
        class="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900/50 sm:p-6"
      >
        <slot
          :name="`step-${currentStep.value}`"
          :step="currentStep"
          :index="activeIndex"
          :is-first="isFirst"
          :is-last="isLast"
          :next="next"
          :prev="prev"
        >
          <slot
            :current-step="currentStep"
            :index="activeIndex"
            :is-first="isFirst"
            :is-last="isLast"
            :next="next"
            :prev="prev"
          />
        </slot>

        <div
          v-if="$slots.footer"
          class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5 dark:border-gray-800"
        >
          <slot
            name="footer"
            :current-step="currentStep"
            :index="activeIndex"
            :is-first="isFirst"
            :is-last="isLast"
            :next="next"
            :prev="prev"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, type Component } from 'vue'
import CheckIcon from '@/icons/CheckIcon.vue'

export interface StepItem {
  value: string | number
  title: string
  subtitle?: string
  icon?: Component
  optional?: boolean
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    steps: StepItem[]
    modelValue?: string | number
    orientation?: 'horizontal' | 'vertical'
    linear?: boolean
    completedSteps?: Array<string | number>
    className?: string
  }>(),
  {
    orientation: 'horizontal',
    linear: true,
    completedSteps: () => [],
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', step: StepItem): void
}>()

const internalValue = ref<string | number>(props.modelValue ?? props.steps[0]?.value ?? 0)

watch(
  () => props.modelValue,
  (val) => {
    if (val !== undefined) internalValue.value = val
  },
)

const activeValue = computed(() =>
  props.modelValue !== undefined ? props.modelValue : internalValue.value,
)

const activeIndex = computed(() => {
  const idx = props.steps.findIndex((s) => s.value === activeValue.value)
  return idx >= 0 ? idx : 0
})

const currentStep = computed(() => props.steps[activeIndex.value] ?? null)
const isFirst = computed(() => activeIndex.value === 0)
const isLast = computed(() => activeIndex.value === props.steps.length - 1)

const isCompleted = (idx: number, step: StepItem) =>
  props.completedSteps.includes(step.value) || idx < activeIndex.value

const canClickStep = (idx: number, step: StepItem) => {
  if (step.disabled) return false
  if (!props.linear) return true
  return idx <= activeIndex.value || props.completedSteps.includes(step.value)
}

const getIndicatorClasses = (idx: number, step: StepItem) => [
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
  isCompleted(idx, step)
    ? 'border-brand-500 bg-brand-500 text-white'
    : idx === activeIndex.value
      ? 'border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
      : 'border-gray-200 bg-white text-gray-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400',
]

const goToIndex = (idx: number) => {
  const step = props.steps[idx]
  if (!step || !canClickStep(idx, step)) return
  internalValue.value = step.value
  emit('update:modelValue', step.value)
  emit('change', step)
}

const next = () => {
  if (isLast.value) return
  const nextStep = props.steps[activeIndex.value + 1]
  if (!nextStep || nextStep.disabled) return
  internalValue.value = nextStep.value
  emit('update:modelValue', nextStep.value)
  emit('change', nextStep)
}

const prev = () => {
  if (isFirst.value) return
  const prevStep = props.steps[activeIndex.value - 1]
  if (!prevStep || prevStep.disabled) return
  internalValue.value = prevStep.value
  emit('update:modelValue', prevStep.value)
  emit('change', prevStep)
}

defineExpose({ next, prev })
</script>
