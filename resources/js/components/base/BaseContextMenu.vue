<template>
  <div v-if="$slots.default" :class="wrapperClass" @contextmenu.prevent="show">
    <slot />
  </div>

  <Teleport to="body">
    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div
        v-if="visible"
        ref="menuRef"
        class="fixed z-[999999]"
        :style="{ top: `${position.y}px`, left: `${position.x}px` }"
        @contextmenu.prevent
      >
        <BaseContextMenuList :items="items" @select="handleSelect" />
      </div>
    </transition>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, reactive, ref } from 'vue'
import BaseContextMenuList, { type ContextMenuItem } from './BaseContextMenuList.vue'

export type { ContextMenuItem }

withDefaults(
  defineProps<{
    items: ContextMenuItem[]
    wrapperClass?: string
  }>(),
  {
    wrapperClass: '',
  },
)

const emit = defineEmits<{
  (e: 'show'): void
  (e: 'hide'): void
  (e: 'select', item: ContextMenuItem): void
}>()

const visible = ref(false)
const menuRef = ref<HTMLElement | null>(null)
const position = reactive({ x: 0, y: 0 })

const bindGlobalListeners = () => {
  document.addEventListener('mousedown', onDocumentMouseDown)
  document.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', hide, true)
  window.addEventListener('resize', hide)
}

const unbindGlobalListeners = () => {
  document.removeEventListener('mousedown', onDocumentMouseDown)
  document.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', hide, true)
  window.removeEventListener('resize', hide)
}

const onDocumentMouseDown = (event: MouseEvent) => {
  if (menuRef.value && !menuRef.value.contains(event.target as Node)) {
    hide()
  }
}

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    hide()
  }
}

const show = async (event: MouseEvent) => {
  event.preventDefault()
  position.x = event.clientX
  position.y = event.clientY
  visible.value = true
  bindGlobalListeners()
  emit('show')

  await nextTick()
  if (menuRef.value) {
    const rect = menuRef.value.getBoundingClientRect()
    const padding = 8
    if (position.x + rect.width > window.innerWidth - padding) {
      position.x = Math.max(padding, window.innerWidth - rect.width - padding)
    }
    if (position.y + rect.height > window.innerHeight - padding) {
      position.y = Math.max(padding, window.innerHeight - rect.height - padding)
    }
  }
}

const hide = () => {
  if (!visible.value) return
  visible.value = false
  unbindGlobalListeners()
  emit('hide')
}

const handleSelect = (item: ContextMenuItem) => {
  emit('select', item)
  hide()
}

onBeforeUnmount(unbindGlobalListeners)

defineExpose({ show, hide })
</script>
