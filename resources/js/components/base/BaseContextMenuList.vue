<template>
  <ul
    role="menu"
    class="min-w-[200px] rounded-xl border border-gray-200 bg-white p-1.5 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900"
  >
    <template v-for="(item, index) in items" :key="`${item.label ?? 'sep'}-${index}`">
      <li
        v-if="item.separator"
        role="separator"
        class="my-1.5 border-t border-gray-100 dark:border-gray-800"
      />

      <li
        v-else
        role="none"
        class="relative"
        @mouseenter="onItemEnter(index, item, $event)"
        @mouseleave="onItemLeave(index)"
      >
        <button
          type="button"
          role="menuitem"
          :disabled="item.disabled"
          :aria-haspopup="hasSubmenu(item) ? 'menu' : undefined"
          :aria-expanded="hasSubmenu(item) ? activeSubmenu === index : undefined"
          :class="getItemClasses(item, activeSubmenu === index)"
          @click.stop="onItemClick(index, item, $event)"
        >
          <component
            :is="item.icon"
            v-if="item.icon"
            class="h-4 w-4 shrink-0"
            :class="
              item.danger
                ? 'text-error-500 dark:text-error-400'
                : 'text-gray-500 dark:text-gray-400'
            "
          />

          <span class="flex-1 truncate text-left">{{ item.label }}</span>

          <span
            v-if="item.shortcut && !hasSubmenu(item)"
            class="ml-3 shrink-0 text-[11px] font-normal text-gray-400 dark:text-gray-500"
          >
            {{ item.shortcut }}
          </span>

          <ChevronRightIcon
            v-if="hasSubmenu(item)"
            class="ml-2 h-4 w-4 shrink-0 text-gray-400 dark:text-gray-500"
          />
        </button>

        <transition
          enter-active-class="transition duration-100 ease-out"
          enter-from-class="transform scale-95 opacity-0"
          enter-to-class="transform scale-100 opacity-100"
          leave-active-class="transition duration-75 ease-in"
          leave-from-class="transform scale-100 opacity-100"
          leave-to-class="transform scale-95 opacity-0"
        >
          <div
            v-if="hasSubmenu(item) && activeSubmenu === index"
            :class="['absolute top-0 z-10', flipLeft ? 'right-full pr-1.5' : 'left-full pl-1.5']"
          >
            <BaseContextMenuList :items="item.items!" @select="emit('select', $event)" />
          </div>
        </transition>
      </li>
    </template>
  </ul>
</template>

<script setup lang="ts">
import { ref, type Component } from 'vue'
import ChevronRightIcon from '@/icons/ChevronRightIcon.vue'

defineOptions({ name: 'BaseContextMenuList' })

export interface ContextMenuItem {
  label?: string
  icon?: Component
  shortcut?: string
  command?: () => void
  disabled?: boolean
  danger?: boolean
  separator?: boolean
  items?: ContextMenuItem[]
}

defineProps<{
  items: ContextMenuItem[]
}>()

const emit = defineEmits<{
  (e: 'select', item: ContextMenuItem): void
}>()

const activeSubmenu = ref<number | null>(null)
const flipLeft = ref(false)

const hasSubmenu = (item: ContextMenuItem) => Boolean(item.items && item.items.length > 0)

const getItemClasses = (item: ContextMenuItem, isSubmenuOpen: boolean) => [
  'flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-theme-sm font-medium transition-colors',
  item.disabled
    ? 'cursor-not-allowed opacity-45 text-gray-400 dark:text-gray-600'
    : item.danger
      ? 'cursor-pointer text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-500/10'
      : isSubmenuOpen
        ? 'cursor-pointer bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white'
        : 'cursor-pointer text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/5 dark:hover:text-white',
]

const checkFlip = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement | null
  if (!target) return
  const rect = target.getBoundingClientRect()
  flipLeft.value = rect.right + 216 > window.innerWidth
}

const onItemEnter = (index: number, item: ContextMenuItem, event: MouseEvent) => {
  if (item.disabled) return
  if (hasSubmenu(item)) {
    checkFlip(event)
    activeSubmenu.value = index
  } else {
    activeSubmenu.value = null
  }
}

const onItemLeave = (index: number) => {
  if (activeSubmenu.value === index) {
    activeSubmenu.value = null
  }
}

const onItemClick = (index: number, item: ContextMenuItem, event: MouseEvent) => {
  if (item.disabled) return
  if (hasSubmenu(item)) {
    checkFlip(event)
    activeSubmenu.value = activeSubmenu.value === index ? null : index
    return
  }
  item.command?.()
  emit('select', item)
}
</script>
