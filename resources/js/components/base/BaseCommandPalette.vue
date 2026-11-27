<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-99999 flex items-start justify-center bg-gray-900/50 px-4 pt-[12vh] backdrop-blur-[2px]"
        @click.self="close"
      >
        <div
          role="dialog"
          aria-modal="true"
          class="w-full max-w-xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-theme-xl dark:border-gray-800 dark:bg-gray-900"
        >
          <!-- Search input -->
          <div
            class="flex items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-gray-800"
          >
            <SearchIcon class="h-4 w-4 shrink-0 fill-gray-400" />
            <input
              ref="inputRef"
              v-model="query"
              type="text"
              :placeholder="placeholder"
              class="w-full bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:text-white/90"
              @keydown="onKeydown"
            />
            <kbd
              class="rounded border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-[11px] font-medium text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            >
              ESC
            </kbd>
          </div>

          <!-- Results -->
          <div class="max-h-80 overflow-y-auto p-2 custom-scrollbar">
            <template v-if="filteredItems.length > 0">
              <div
                v-for="(groupItems, groupName) in groupedItems"
                :key="groupName"
                class="mb-2 last:mb-0"
              >
                <p
                  class="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-400"
                >
                  {{ groupName }}
                </p>
                <button
                  v-for="item in groupItems"
                  :key="item.id"
                  type="button"
                  :class="[
                    'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors',
                    flatIndexOf(item.id) === activeIndex
                      ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400'
                      : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-white/5',
                  ]"
                  @mouseenter="activeIndex = flatIndexOf(item.id)"
                  @click="selectItem(item)"
                >
                  <div class="min-w-0">
                    <p class="truncate font-medium">
                      {{ item.label }}
                    </p>
                    <p v-if="item.description" class="truncate text-xs text-gray-400">
                      {{ item.description }}
                    </p>
                  </div>
                  <span
                    v-if="item.shortcut"
                    class="shrink-0 text-xs text-gray-400 dark:text-gray-500"
                  >
                    {{ item.shortcut }}
                  </span>
                </button>
              </div>
            </template>

            <div v-else class="py-10 text-center text-sm text-gray-400 dark:text-gray-500">
              {{ emptyText }}
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import SearchIcon from '@/icons/SearchIcon.vue'

export interface CommandPaletteItem {
  id: string
  label: string
  group: string
  description?: string
  shortcut?: string
  keywords?: string[]
}

const props = withDefaults(
  defineProps<{
    isOpen: boolean
    items: CommandPaletteItem[]
    placeholder?: string
    emptyText?: string
  }>(),
  {
    placeholder: 'Buscar páginas o acciones...',
    emptyText: 'Sin resultados coincidentes',
  },
)

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void
  (e: 'select', item: CommandPaletteItem): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const query = ref('')
const activeIndex = ref(0)

const filteredItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return props.items
  return props.items.filter((item) => {
    const haystack = [item.label, item.group, item.description ?? '', ...(item.keywords ?? [])]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
})

const groupedItems = computed(() => {
  const map: Record<string, CommandPaletteItem[]> = {}
  for (const item of filteredItems.value) {
    if (!map[item.group]) map[item.group] = []
    map[item.group].push(item)
  }
  return map
})

const flatIndexOf = (id: string) => filteredItems.value.findIndex((i) => i.id === id)

const close = () => {
  emit('update:isOpen', false)
}

const selectItem = (item: CommandPaletteItem) => {
  emit('select', item)
  close()
}

const onKeydown = (e: KeyboardEvent) => {
  const count = filteredItems.value.length
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'ArrowDown' && count > 0) {
    e.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % count
  } else if (e.key === 'ArrowUp' && count > 0) {
    e.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + count) % count
  } else if (e.key === 'Enter' && count > 0) {
    e.preventDefault()
    const item = filteredItems.value[activeIndex.value]
    if (item) selectItem(item)
  }
}

watch(
  () => props.isOpen,
  async (open) => {
    if (open) {
      query.value = ''
      activeIndex.value = 0
      await nextTick()
      inputRef.value?.focus()
    }
  },
)

watch(filteredItems, () => {
  activeIndex.value = 0
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
