<template>
  <BaseModal v-model:is-open="state.isOpen" size="sm" @close="handleClose">
    <template #body>
      <div class="flex flex-col items-center text-center">
        <AnimatedDialogIcon
          v-if="state.icon"
          :key="`${state.isOpen}-${state.icon}`"
          :type="state.icon"
        />

        <h3 v-if="state.title" class="mt-4 text-lg font-semibold text-gray-800 dark:text-white/90">
          {{ state.title }}
        </h3>

        <p v-if="state.description" class="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {{ state.description }}
        </p>

        <div v-if="state.type === 'prompt'" ref="inputWrapperRef" class="mt-5 w-full">
          <BaseInput
            v-model="inputValue"
            type="text"
            :placeholder="state.placeholder"
            @keydown.enter.prevent="handleConfirm"
          />
        </div>
      </div>

      <div class="mt-6 flex items-center justify-center gap-3">
        <BaseButton v-if="state.type !== 'alert'" variant="outline" @click="handleCancel">
          {{ state.cancelLabel }}
        </BaseButton>
        <BaseButton :variant="state.destructive ? 'danger' : 'primary'" @click="handleConfirm">
          {{ state.confirmLabel }}
        </BaseButton>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import BaseModal from '@/components/base/BaseModal.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import AnimatedDialogIcon from '@/components/shared/AnimatedDialogIcon.vue'
import { useDialog } from '@/composables/useDialog'

const { state, close } = useDialog()

const inputValue = ref('')
const inputWrapperRef = ref<HTMLElement | null>(null)

watch(
  () => state.isOpen,
  (open) => {
    if (open) {
      inputValue.value = state.initialValue
      nextTick(() => inputWrapperRef.value?.querySelector('input')?.focus())
    }
  },
)

function handleConfirm() {
  if (state.type === 'prompt') {
    close(inputValue.value)
  } else {
    close(true)
  }
}

function handleCancel() {
  if (state.type === 'prompt') {
    close(null)
  } else {
    close(false)
  }
}

function handleClose() {
  const value = state.type === 'prompt' ? null : false
  close(value)
}
</script>
