<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center gap-8">
      <!-- Default Checkbox -->
      <BaseCheckbox v-model="checkboxOne" label="Default" />

      <!-- Checked Checkbox -->
      <BaseCheckbox v-model="checkboxTwo" label="Checked" />

      <!-- Disabled Checkbox -->
      <BaseCheckbox v-model="checkboxThree" label="Disabled" disabled />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseCheckbox from '@/components/base/BaseCheckbox.vue'

const checkboxOne = ref(false)
const checkboxTwo = ref(true)
const checkboxThree = ref(true)
</script>
