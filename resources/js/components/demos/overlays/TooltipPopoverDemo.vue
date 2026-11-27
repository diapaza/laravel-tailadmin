<template>
  <div class="space-y-6">
    <ComponentCard title="Tooltips (4 posiciones)">
      <div class="flex flex-wrap items-center gap-4 py-4">
        <BaseTooltip text="Tooltip superior" position="top">
          <BaseButton size="sm" variant="outline"> Top </BaseButton>
        </BaseTooltip>
        <BaseTooltip text="Tooltip inferior" position="bottom">
          <BaseButton size="sm" variant="outline"> Bottom </BaseButton>
        </BaseTooltip>
        <BaseTooltip text="Tooltip izquierdo" position="left">
          <BaseButton size="sm" variant="outline"> Left </BaseButton>
        </BaseTooltip>
        <BaseTooltip text="Tooltip derecho" position="right">
          <BaseButton size="sm" variant="outline"> Right </BaseButton>
        </BaseTooltip>
      </div>
    </ComponentCard>

    <ComponentCard title="Popovers Interactivos">
      <div class="flex flex-wrap items-center gap-4 py-2">
        <BasePopover title="Resumen de Almacén" position="bottom-start">
          <template #trigger>
            <BaseButton variant="primary" size="sm"> Ver resumen rápido </BaseButton>
          </template>
          <template #default="{ close }">
            <p class="text-xs text-gray-500 dark:text-gray-400">
              8 activos registrados en 4 zonas operativas. 4 disponibles para asignación inmediata.
            </p>
            <div class="mt-3 flex justify-end">
              <BaseButton size="sm" variant="outline" @click="close"> Entendido </BaseButton>
            </div>
          </template>
        </BasePopover>

        <BasePopover title="Copiar Token API" position="bottom-start">
          <template #trigger>
            <BaseButton variant="outline" size="sm"> Credencial rápida </BaseButton>
          </template>
          <div class="space-y-2.5">
            <code
              class="block rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300"
            >
              tk_live_9f8a7b6c5d4e
            </code>
            <BaseCopyButton text="tk_live_9f8a7b6c5d4e" label="Copiar token" />
          </div>
        </BasePopover>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCopyButton from '@/components/base/BaseCopyButton.vue'
import BasePopover from '@/components/base/BasePopover.vue'
import BaseTooltip from '@/components/base/BaseTooltip.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
</script>
