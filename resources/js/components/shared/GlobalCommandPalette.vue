<template>
  <BaseCommandPalette
    v-model:is-open="isOpen"
    :items="commandItems"
    placeholder="Ir a una vista o ejecutar acción... (Ctrl+K)"
    @select="onSelect"
  />
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseCommandPalette, {
  type CommandPaletteItem,
} from '@/components/base/BaseCommandPalette.vue'
import { menuGroups } from '@/constants/menu'

const router = useRouter()
const isOpen = ref(false)

const commandItems = computed<CommandPaletteItem[]>(() => {
  const result: CommandPaletteItem[] = []
  for (const group of menuGroups) {
    for (const item of group.items) {
      if (item.path) {
        result.push({
          id: item.path,
          label: item.name,
          group: group.title,
          description: item.path,
        })
      }
      if (item.subItems) {
        for (const sub of item.subItems) {
          result.push({
            id: sub.path,
            label: sub.name,
            group: item.name,
            description: sub.path,
          })
        }
      }
    }
  }
  return result
})

const onSelect = (item: CommandPaletteItem) => {
  if (item.id.startsWith('/')) {
    router.push(item.id)
  }
}

const onKeydown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isOpen.value = !isOpen.value
  }
}

const open = () => {
  isOpen.value = true
}

defineExpose({ open })

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>
