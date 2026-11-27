<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-99999 flex bg-gray-900/50 backdrop-blur-[2px]"
        :class="containerAlignClasses[position]"
        @click.self="closeOnBackdrop && close()"
      >
        <div
          role="dialog"
          aria-modal="true"
          :class="[
            'flex flex-col bg-white shadow-theme-xl dark:border-gray-800 dark:bg-gray-900',
            panelDimensionClasses,
            className,
          ]"
        >
          <!-- Header -->
          <div
            v-if="title || subtitle || $slots.header"
            class="flex items-start justify-between gap-4 border-b border-gray-200 px-6 py-4 dark:border-gray-800"
          >
            <slot name="header">
              <div>
                <h3 v-if="title" class="text-lg font-semibold text-gray-800 dark:text-white/90">
                  {{ title }}
                </h3>
                <p v-if="subtitle" class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
                  {{ subtitle }}
                </p>
              </div>
            </slot>

            <BaseCloseButton @click="close" />
          </div>

          <!-- Body -->
          <div class="flex-1 overflow-y-auto px-6 py-5 custom-scrollbar">
            <slot />
          </div>

          <!-- Footer -->
          <div
            v-if="$slots.footer"
            class="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-800"
          >
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import BaseCloseButton from './BaseCloseButton.vue'

export type DrawerPosition = 'right' | 'left' | 'top' | 'bottom'
export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl'

const props = withDefaults(
  defineProps<{
    isOpen: boolean
    title?: string
    subtitle?: string
    position?: DrawerPosition
    size?: DrawerSize
    closeOnBackdrop?: boolean
    className?: string
  }>(),
  {
    title: '',
    subtitle: '',
    position: 'right',
    size: 'md',
    closeOnBackdrop: true,
    className: '',
  },
)

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
  (e: 'close'): void
}>()

const close = () => {
  emit('update:isOpen', false)
  emit('close')
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.isOpen) {
    close()
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

const containerAlignClasses: Record<DrawerPosition, string> = {
  right: 'justify-end items-stretch',
  left: 'justify-start items-stretch',
  top: 'items-start justify-stretch flex-col',
  bottom: 'items-end justify-end flex-col',
}

const horizontalSizes: Record<DrawerSize, string> = {
  sm: 'w-full max-w-sm h-full',
  md: 'w-full max-w-md h-full',
  lg: 'w-full max-w-xl h-full',
  xl: 'w-full max-w-2xl h-full',
}

const verticalSizes: Record<DrawerSize, string> = {
  sm: 'w-full max-h-[35vh]',
  md: 'w-full max-h-[50vh]',
  lg: 'w-full max-h-[70vh]',
  xl: 'w-full max-h-[85vh]',
}

const panelDimensionClasses = computed(() =>
  props.position === 'left' || props.position === 'right'
    ? horizontalSizes[props.size]
    : verticalSizes[props.size],
)
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
