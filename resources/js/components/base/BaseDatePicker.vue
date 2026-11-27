<template>
  <div ref="containerRef" :class="['relative w-full', className]">
    <button
      type="button"
      :disabled="disabled"
      class="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-gray-300 bg-transparent px-3.5 text-left text-sm shadow-theme-xs transition-colors focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-gray-700 dark:bg-gray-900 dark:focus:border-brand-800"
      @click="isOpen = !isOpen"
    >
      <span
        :class="
          modelValue ? 'text-gray-800 dark:text-white/90' : 'text-gray-400 dark:text-white/30'
        "
      >
        {{ displayLabel || placeholder }}
      </span>
      <CalenderIcon class="h-4 w-4 shrink-0 fill-gray-400" />
    </button>

    <div
      v-if="isOpen"
      class="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-gray-200 bg-white p-3.5 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900"
    >
      <!-- Month Header -->
      <div class="mb-3 flex items-center justify-between">
        <button
          type="button"
          class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
          @click="prevMonth"
        >
          ‹
        </button>
        <span class="text-sm font-semibold capitalize text-gray-800 dark:text-white/90">
          {{ monthLabel }}
        </span>
        <button
          type="button"
          class="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5"
          @click="nextMonth"
        >
          ›
        </button>
      </div>

      <!-- Weekdays -->
      <div class="mb-1 grid grid-cols-7 text-center text-[11px] font-semibold text-gray-400">
        <span v-for="d in weekdays" :key="d">{{ d }}</span>
      </div>

      <!-- Days Grid -->
      <div class="grid grid-cols-7 gap-1 text-center text-xs">
        <span v-for="blank in firstDayOffset" :key="`b-${blank}`" />
        <button
          v-for="day in daysInMonth"
          :key="day"
          type="button"
          :class="[
            'flex h-8 w-8 items-center justify-center rounded-lg font-medium transition-colors',
            isSelected(day)
              ? 'bg-brand-500 text-white'
              : isToday(day)
                ? 'border border-brand-400 text-brand-600 dark:text-brand-400'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5',
          ]"
          @click="selectDay(day)"
        >
          {{ day }}
        </button>
      </div>

      <!-- Quick Presets -->
      <div
        v-if="showPresets"
        class="mt-3 flex flex-wrap gap-1.5 border-t border-gray-100 pt-2.5 dark:border-gray-800"
      >
        <button
          v-for="preset in presets"
          :key="preset.label"
          type="button"
          class="rounded-md bg-gray-100 px-2 py-1 text-[11px] font-medium text-gray-600 hover:bg-brand-50 hover:text-brand-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-brand-500/15 dark:hover:text-brand-400"
          @click="applyPreset(preset.offsetDays)"
        >
          {{ preset.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useClickOutside } from '@/composables/useClickOutside'
import CalenderIcon from '@/icons/CalenderIcon.vue'

const props = withDefaults(
  defineProps<{
    modelValue: string
    placeholder?: string
    showPresets?: boolean
    disabled?: boolean
    className?: string
  }>(),
  {
    placeholder: 'Seleccionar fecha...',
    showPresets: true,
    disabled: false,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const containerRef = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const today = new Date()
const viewYear = ref(today.getFullYear())
const viewMonth = ref(today.getMonth())

useClickOutside(containerRef, () => {
  isOpen.value = false
})

const weekdays = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']
const presets = [
  { label: 'Hoy', offsetDays: 0 },
  { label: 'Ayer', offsetDays: -1 },
  { label: '+7 días', offsetDays: 7 },
]

const pad = (n: number) => String(n).padStart(2, '0')
const formatIso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`

const monthLabel = computed(() =>
  new Date(viewYear.value, viewMonth.value, 1).toLocaleDateString('es-ES', {
    month: 'long',
    year: 'numeric',
  }),
)

const daysInMonth = computed(() => new Date(viewYear.value, viewMonth.value + 1, 0).getDate())

const firstDayOffset = computed(() => {
  const day = new Date(viewYear.value, viewMonth.value, 1).getDay()
  return day === 0 ? 6 : day - 1
})

const displayLabel = computed(() => {
  if (!props.modelValue) return ''
  const [y, m, d] = props.modelValue.split('-').map(Number)
  if (!y || !m || !d) return props.modelValue
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
})

const isSelected = (day: number) =>
  props.modelValue === formatIso(viewYear.value, viewMonth.value, day)

const isToday = (day: number) =>
  viewYear.value === today.getFullYear() &&
  viewMonth.value === today.getMonth() &&
  day === today.getDate()

const prevMonth = () => {
  if (viewMonth.value === 0) {
    viewMonth.value = 11
    viewYear.value--
  } else {
    viewMonth.value--
  }
}

const nextMonth = () => {
  if (viewMonth.value === 11) {
    viewMonth.value = 0
    viewYear.value++
  } else {
    viewMonth.value++
  }
}

const selectDay = (day: number) => {
  emit('update:modelValue', formatIso(viewYear.value, viewMonth.value, day))
  isOpen.value = false
}

const applyPreset = (offsetDays: number) => {
  const target = new Date()
  target.setDate(target.getDate() + offsetDays)
  viewYear.value = target.getFullYear()
  viewMonth.value = target.getMonth()
  emit('update:modelValue', formatIso(target.getFullYear(), target.getMonth(), target.getDate()))
  isOpen.value = false
}
</script>
