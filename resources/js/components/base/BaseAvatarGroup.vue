<template>
  <div :class="['flex items-center -space-x-2.5', className]">
    <div
      v-for="(avatar, idx) in visibleAvatars"
      :key="`${avatar.src}-${idx}`"
      class="rounded-full ring-2 ring-white dark:ring-gray-900"
      :title="avatar.alt"
    >
      <BaseAvatar :src="avatar.src" :alt="avatar.alt" :size="size" :status="avatar.status" />
    </div>

    <span
      v-if="overflowCount > 0"
      :class="[
        'inline-flex items-center justify-center rounded-full bg-gray-100 font-semibold text-gray-600 ring-2 ring-white dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-900',
        overflowSizeClasses[size],
      ]"
    >
      +{{ overflowCount }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseAvatar, { type BaseAvatarProps } from './BaseAvatar.vue'

export interface AvatarGroupItem {
  src: string
  alt?: string
  status?: BaseAvatarProps['status']
}

const props = withDefaults(
  defineProps<{
    avatars: AvatarGroupItem[]
    max?: number
    size?: BaseAvatarProps['size']
    className?: string
  }>(),
  {
    max: 4,
    size: 'medium',
    className: '',
  },
)

const visibleAvatars = computed(() => props.avatars.slice(0, props.max))
const overflowCount = computed(() => Math.max(0, props.avatars.length - props.max))

const overflowSizeClasses: Record<NonNullable<BaseAvatarProps['size']>, string> = {
  xsmall: 'h-6 w-6 text-[10px]',
  small: 'h-8 w-8 text-xs',
  medium: 'h-10 w-10 text-xs',
  large: 'h-12 w-12 text-sm',
  xlarge: 'h-14 w-14 text-sm',
  xxlarge: 'h-16 w-16 text-base',
}
</script>
