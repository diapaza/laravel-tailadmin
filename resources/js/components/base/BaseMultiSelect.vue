<template>
  <div ref="multiSelectRef" :class="['relative w-full', wrapperClass]">
    <div
      :id="id"
      :class="triggerClasses"
      role="combobox"
      :aria-expanded="isOpen"
      aria-haspopup="listbox"
      :tabindex="disabled ? -1 : 0"
      @click="toggleDropdown"
      @keydown.enter.prevent="toggleDropdown"
      @keydown.space.prevent="toggleDropdown"
      @keydown.escape="isOpen = false"
    >
      <span v-if="selectedItems.length === 0" class="text-gray-400 dark:text-white/30">
        {{ placeholder }}
      </span>
      <div v-else class="flex flex-wrap items-center flex-auto gap-2">
        <div
          v-for="item in selectedItems"
          :key="item.value"
          class="group flex items-center justify-center h-[30px] rounded-full border-[0.7px] border-transparent bg-gray-100 py-1 pl-2.5 pr-2 text-sm text-gray-800 hover:border-gray-200 dark:bg-gray-800 dark:text-white/90 dark:hover:border-gray-800"
        >
          <span>{{ item.label }}</span>
          <button
            type="button"
            class="pl-2 text-gray-500 cursor-pointer group-hover:text-gray-400 dark:text-gray-400"
            aria-label="Remove item"
            :disabled="disabled"
            @click.stop="removeItem(item)"
          >
            <CloseIcon class="fill-current" width="14" height="14" />
          </button>
        </div>
      </div>
      <ChevronDownIcon
        class="ml-auto h-5 w-5 shrink-0 text-gray-700 dark:text-gray-400 transition-transform duration-200"
        :class="{ 'rotate-180': isOpen }"
      />
    </div>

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
        class="absolute z-50 w-full mt-1 bg-white rounded-lg shadow-theme-xs border border-gray-200 dark:bg-gray-900 dark:border-gray-700"
      >
        <ul
          class="overflow-y-auto py-1 custom-scrollbar max-h-60"
          role="listbox"
          aria-multiselectable="true"
        >
          <li
            v-for="item in props.options"
            :key="item.value"
            :class="[
              'relative flex items-center w-full px-3 py-2.5 text-sm cursor-pointer transition-colors',
              isSelected(item)
                ? 'bg-brand-500/10 text-brand-600 font-medium dark:text-brand-400'
                : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/[0.03]',
            ]"
            role="option"
            :aria-selected="isSelected(item)"
            @click="toggleItem(item)"
          >
            <span class="grow truncate">{{ item.label }}</span>
            <CheckIcon v-if="isSelected(item)" class="h-4 w-4 stroke-brand-500 shrink-0" />
          </li>
        </ul>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import CloseIcon from '@/icons/CloseIcon.vue'
import ChevronDownIcon from '@/icons/ChevronDownIcon.vue'
import CheckIcon from '@/icons/CheckIcon.vue'
import { useClickOutside } from '@/composables/useSelect'
import type { SelectOption } from '@/composables/useSelect'

const props = withDefaults(
  defineProps<{
    options: SelectOption[]
    modelValue?: SelectOption[]
    placeholder?: string
    disabled?: boolean
    id?: string
    state?: 'default' | 'error' | 'success'
    className?: string
    wrapperClass?: string
  }>(),
  {
    modelValue: () => [],
    placeholder: 'Select items...',
    disabled: false,
    state: 'default',
    className: '',
    wrapperClass: '',
  },
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: SelectOption[]): void
}>()

const isOpen = ref(false)
const selectedItems = computed(() => props.modelValue)
const multiSelectRef = ref<HTMLElement | null>(null)

const stateClasses = {
  default:
    'border-gray-300 focus:border-brand-300 focus:ring-brand-500/10 dark:border-gray-700 dark:focus:border-brand-800',
  error:
    'border-error-300 focus:border-error-300 focus:ring-error-500/10 dark:border-error-700 dark:focus:border-error-800',
  success:
    'border-success-300 focus:border-success-300 focus:ring-success-500/10 dark:border-success-700 dark:focus:border-success-800',
}

const triggerClasses = computed(() => [
  'min-h-11 flex items-center w-full rounded-lg border bg-transparent px-4 py-1.5 text-sm text-gray-800 shadow-theme-xs focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90',
  stateClasses[props.state],
  props.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
  props.className,
])

const toggleDropdown = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

const toggleItem = (item: SelectOption) => {
  if (props.disabled) return
  const exists = selectedItems.value.some((selected) => selected.value === item.value)
  const next = exists
    ? selectedItems.value.filter((selected) => selected.value !== item.value)
    : [...selectedItems.value, item]
  emit('update:modelValue', next)
}

const removeItem = (item: SelectOption) => {
  if (props.disabled) return
  const next = selectedItems.value.filter((selected) => selected.value !== item.value)
  emit('update:modelValue', next)
}

const isSelected = (item: SelectOption) => {
  return selectedItems.value.some((selected) => selected.value === item.value)
}

useClickOutside(multiSelectRef, () => {
  isOpen.value = false
})
</script>
