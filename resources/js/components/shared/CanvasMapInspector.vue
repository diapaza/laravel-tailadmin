<template>
  <div
    class="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]"
  >
    <div
      class="mb-4 flex items-center justify-between border-b border-gray-100 pb-3 dark:border-gray-800"
    >
      <h4 class="text-sm font-semibold text-gray-800 dark:text-white/90">Inspector</h4>
      <BaseBadge v-if="item" color="primary" size="sm">
        {{ item.shape }}
      </BaseBadge>
    </div>

    <div v-if="item" class="flex flex-1 flex-col gap-4">
      <div>
        <BaseLabel label-for="map-item-label" label="Label" />
        <BaseInput
          id="map-item-label"
          :model-value="item.label"
          type="text"
          @update:model-value="update({ label: String($event) })"
        />
      </div>

      <div>
        <BaseLabel label="Color" />
        <div class="flex flex-wrap gap-2">
          <button
            v-for="swatch in swatches"
            :key="swatch"
            type="button"
            class="h-7 w-7 rounded-full border-2 transition-transform hover:scale-110"
            :class="
              item.fill === swatch
                ? 'border-gray-900 scale-110 dark:border-white'
                : 'border-transparent'
            "
            :style="{ backgroundColor: swatch }"
            @click="update({ fill: swatch })"
          />
        </div>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <BaseLabel label-for="map-item-x" label="X" />
          <BaseInput
            id="map-item-x"
            :model-value="item.x"
            type="number"
            @update:model-value="update({ x: Number($event) || 0 })"
          />
        </div>
        <div>
          <BaseLabel label-for="map-item-y" label="Y" />
          <BaseInput
            id="map-item-y"
            :model-value="item.y"
            type="number"
            @update:model-value="update({ y: Number($event) || 0 })"
          />
        </div>
        <div>
          <BaseLabel label-for="map-item-w" label="Width" />
          <BaseInput
            id="map-item-w"
            :model-value="item.width"
            type="number"
            @update:model-value="update({ width: Math.max(36, Number($event) || 36) })"
          />
        </div>
        <div>
          <BaseLabel label-for="map-item-h" label="Height" />
          <BaseInput
            id="map-item-h"
            :model-value="item.height"
            type="number"
            @update:model-value="update({ height: Math.max(36, Number($event) || 36) })"
          />
        </div>
      </div>

      <div>
        <BaseLabel label-for="map-item-rot" label="Rotation (°)" />
        <BaseInput
          id="map-item-rot"
          :model-value="item.rotation"
          type="number"
          @update:model-value="update({ rotation: Number($event) || 0 })"
        />
      </div>

      <div class="text-gray-700 dark:text-gray-300">
        <BaseCheckbox
          :model-value="Boolean(item.locked)"
          label="Lock position & size"
          @update:model-value="update({ locked: $event })"
        />
      </div>

      <div class="mt-auto flex flex-col gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
        <BaseButton size="sm" variant="outline" class="w-full" @click="emit('duplicate', item.id)">
          Duplicate
        </BaseButton>
        <BaseButton size="sm" variant="danger" class="w-full" @click="emit('remove', item.id)">
          Delete Object
        </BaseButton>
      </div>
    </div>

    <div v-else class="flex flex-1 flex-col items-center justify-center py-10 text-center">
      <p class="text-sm font-medium text-gray-700 dark:text-gray-300">No object selected</p>
      <p class="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">
        Click any item on the 2D map to inspect, resize, rotate, or customize it.
      </p>
      <p class="mt-4 text-theme-xs text-gray-400 dark:text-gray-500">
        Total objects: <strong class="text-gray-700 dark:text-gray-300">{{ totalCount }}</strong>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCheckbox from '@/components/base/BaseCheckbox.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import type { CanvasMapItem } from '@/composables/useCanvasMap'

const props = defineProps<{
  item: CanvasMapItem | null
  totalCount: number
}>()

const emit = defineEmits<{
  (e: 'update', payload: { id: string; patch: Partial<CanvasMapItem> }): void
  (e: 'duplicate', id: string): void
  (e: 'remove', id: string): void
}>()

const swatches = [
  '#465fff',
  '#0ba5ec',
  '#12b76a',
  '#f79009',
  '#f04438',
  '#7a5af8',
  '#fb6514',
  '#475467',
]

const update = (patch: Partial<CanvasMapItem>) => {
  if (!props.item) return
  emit('update', { id: props.item.id, patch })
}
</script>
