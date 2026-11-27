<template>
  <div class="space-y-6">
    <!-- Single Select Input -->
    <div>
      <BaseLabel label="Select Input" />
      <BaseSelect v-model="singleSelect" placeholder="Select Option" :options="selectOptions" />
    </div>

    <!-- Multiple Select Input -->
    <div>
      <BaseLabel label="Multiple Select Input" />
      <BaseMultiSelect v-model="selectedItems" :options="optionss" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseMultiSelect from '@/components/base/BaseMultiSelect.vue'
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
