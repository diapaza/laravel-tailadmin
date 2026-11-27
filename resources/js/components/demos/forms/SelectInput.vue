<template>
  <div class="space-y-6">
    <!-- Single Select Input -->
    <div>
      <BaseLabel label="Select Input" />
      <BaseSelect v-model="singleSelect" placeholder="Select Option" :options="selectOptions" />
    </div>

    <!-- Multiple Select Input -->
    <div>
      <MultipleSelect v-model="selectedItems" :options="optionss" class="w-full" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import MultipleSelect from './MultipleSelect.vue'
import type { SelectOption } from '@/composables/useSelect'

const optionss: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
  { value: 'graphs', label: 'Graphs' },
]

const selectedItems = ref<SelectOption[]>([])

const singleSelect = ref('')

const selectOptions: SelectOption[] = [
  { value: 'marketing', label: 'Marketing' },
  { value: 'template', label: 'Template' },
  { value: 'development', label: 'Development' },
]
</script>
