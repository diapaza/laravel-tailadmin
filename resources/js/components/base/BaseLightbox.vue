<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isOpen && activeImage"
        class="fixed inset-0 z-99999 flex flex-col items-center justify-center bg-gray-950/90 p-4 backdrop-blur-xs"
        @click.self="close"
      >
        <div class="mb-3 flex w-full max-w-4xl items-center justify-between text-white">
          <span class="text-sm font-medium text-white/80">
            {{ currentIndex + 1 }} / {{ images.length }}
            <span v-if="activeImage.caption" class="ml-2 text-white/60">
              · {{ activeImage.caption }}
            </span>
          </span>
          <BaseCloseButton @click="close" />
        </div>

        <div class="relative flex w-full max-w-4xl items-center justify-center">
          <button
            v-if="images.length > 1"
            type="button"
            aria-label="Previous image"
            class="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl text-white transition-colors hover:bg-white/25"
            @click="prev"
          >
            ‹
          </button>

          <img
            :src="activeImage.src"
            :alt="activeImage.alt || activeImage.caption || 'Preview'"
            class="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
          />

          <button
            v-if="images.length > 1"
            type="button"
            aria-label="Next image"
            class="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl text-white transition-colors hover:bg-white/25"
            @click="next"
          >
            ›
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import BaseCloseButton from './BaseCloseButton.vue'

export interface LightboxImage {
  src: string
  alt?: string
  caption?: string
}

const props = defineProps<{
  isOpen: boolean
  images: LightboxImage[]
  currentIndex: number
}>()

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
  (e: 'update:currentIndex', index: number): void
}>()

const activeImage = computed(() => props.images[props.currentIndex])

const close = () => emit('update:isOpen', false)

const prev = () => {
  if (props.images.length <= 1) return
  emit('update:currentIndex', (props.currentIndex - 1 + props.images.length) % props.images.length)
}

const next = () => {
  if (props.images.length <= 1) return
  emit('update:currentIndex', (props.currentIndex + 1) % props.images.length)
}

const onKeydown = (e: KeyboardEvent) => {
  if (!props.isOpen) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'ArrowRight') next()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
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
