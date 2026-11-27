<template>
  <div ref="selectRef" :class="['relative', borderless ? 'h-full' : 'w-full', wrapperClass]">
    <input v-if="name" type="hidden" :name="name" :value="modelValue" />

    <!-- Trigger -->
    <button
      :id="id"
      type="button"
      :disabled="disabled"
      :class="triggerClasses"
      role="combobox"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      @click="toggleDropdown"
      @keydown="onKeyDown"
    >
      <span v-if="selectedOption" class="truncate flex-1 text-left">
        {{ selectedOption.label }}
      </span>
      <span v-else class="truncate flex-1 text-left text-gray-400 dark:text-white/30">
        {{ placeholder || 'Select...' }}
      </span>

      <ChevronDownIcon
        class="h-5 w-5 shrink-0 text-gray-700 dark:text-gray-400 transition-transform duration-200 ml-2"
        :class="{ 'rotate-180': isOpen }"
      />
    </button>

    <!-- Dropdown -->
    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div
        v-if="isOpen"
        :class="[
          'absolute z-50 w-full mt-1 bg-white rounded-lg shadow-theme-xs border border-gray-200 dark:bg-gray-900 dark:border-gray-700',
          dropdownClass,
        ]"
      >
        <ul class="max-h-60 overflow-y-auto py-1 custom-scrollbar" role="listbox">
          <li
            v-for="(option, index) in options"
            :key="option.value"
            :class="getOptionClasses(option, index)"
            role="option"
            :aria-selected="option.value === modelValue"
            :aria-disabled="option.disabled || undefined"
            @click="selectOption(option)"
            @mouseenter="!option.disabled && (highlightedIndex = index)"
          >
            <span class="block truncate flex-1">{{ option.label }}</span>
            <CheckIcon
              v-if="option.value === modelValue"
              class="h-4 w-4 stroke-brand-500 shrink-0"
            />
          </li>

          <li
            v-if="options.length === 0"
            class="px-3 py-4 text-center text-sm text-gray-500 dark:text-gray-400"
          >
            No options available
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import ChevronDownIcon from '@/icons/ChevronDownIcon.vue'
import CheckIcon from '@/icons/CheckIcon.vue'
import { useClickOutside, useSelectKeyboard } from '@/composables/useSelect'
import type { SelectOption } from '@/composables/useSelect'

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    options?: SelectOption[]
    placeholder?: string
    disabled?: boolean
    id?: string
    name?: string
    state?: 'default' | 'error' | 'success'
    borderless?: boolean
    className?: string
    wrapperClass?: string
    dropdownClass?: string
  }>(),
  {
    modelValue: '',
    options: () => [],
    placeholder: '',
    disabled: false,
    state: 'default',
    borderless: false,
    className: '',
    wrapperClass: '',
    dropdownClass: '',
  },
)

const emits = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

const isOpen = ref(false)
const selectRef = ref<HTMLElement | null>(null)

const stateClasses = {
  default:
    'border-gray-300 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700 dark:focus:border-brand-800',
  error:
    'border-error-300 focus:border-error-300 focus:ring-error-500/10 dark:border-error-700 dark:focus:border-error-800',
  success:
    'border-success-300 focus:border-success-300 focus:ring-success-500/10 dark:border-success-700 dark:focus:border-success-800',
}

const triggerClasses = computed(() => [
  props.borderless
    ? 'h-full w-full border-0 bg-transparent px-3 text-sm text-gray-700 focus:outline-hidden dark:text-gray-300 flex items-center justify-between gap-1'
    : 'h-11 w-full rounded-lg border bg-transparent px-4 py-2.5 text-sm text-gray-800 shadow-theme-xs focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 flex items-center justify-between',
  props.borderless ? '' : stateClasses[props.state],
  props.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
  props.className,
])

const selectedOption = computed(
  () => props.options.find((opt) => opt.value === props.modelValue) ?? null,
)

const itemCount = computed(() => props.options.length)

const { highlightedIndex, resetHighlight, handleKeyDown } = useSelectKeyboard(
  itemCount,
  isOpen,
  (index: number) => {
    const option = props.options[index]
    if (option && !option.disabled) {
      selectOption(option)
    }
  },
)

useClickOutside(selectRef, () => {
  closeDropdown()
})

const getOptionClasses = (option: SelectOption, index: number) => [
  'relative flex items-center w-full px-3 py-2.5 text-sm transition-colors',
  option.disabled
    ? 'opacity-50 cursor-not-allowed text-gray-400 dark:text-gray-600'
    : highlightedIndex.value === index
      ? 'cursor-pointer bg-brand-500/10 text-brand-600 dark:text-brand-400'
      : 'cursor-pointer text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/[0.03]',
  option.value === props.modelValue ? 'font-medium' : '',
]

const toggleDropdown = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    const currentIndex = props.options.findIndex((opt) => opt.value === props.modelValue)
    highlightedIndex.value = currentIndex >= 0 ? currentIndex : 0
  } else {
    resetHighlight()
  }
}

const closeDropdown = () => {
  if (!isOpen.value) return
  isOpen.value = false
  resetHighlight()
}

const selectOption = (option: SelectOption) => {
  if (option.disabled) return
  emits('update:modelValue', option.value)
  emits('change', option.value)
  closeDropdown()
}

const onKeyDown = (event: KeyboardEvent) => {
  if (props.disabled) return
  if (event.key === ' ' && !isOpen.value) {
    event.preventDefault()
    toggleDropdown()
    return
  }
  handleKeyDown(event)
}
</script>
