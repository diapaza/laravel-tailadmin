<template>
  <div class="space-y-6">
    <ComponentCard title="Drawer / SlideOver Positions">
      <div class="flex flex-wrap gap-3">
        <BaseButton variant="primary" @click="openDrawer('right')"> Abrir Derecha </BaseButton>
        <BaseButton variant="outline" @click="openDrawer('left')"> Abrir Izquierda </BaseButton>
        <BaseButton variant="outline" @click="openDrawer('bottom')"> Abrir Inferior </BaseButton>
      </div>
    </ComponentCard>

    <DetailDrawer
      v-model:is-open="isOpen"
      :position="position"
      title="Detalle de Equipo TI"
      subtitle="INV-SRV-01 · Rack Principal Zona B"
      confirm-text="Guardar cambios"
      @confirm="isOpen = false"
    >
      <div class="space-y-4">
        <div>
          <BaseLabel label="Nombre del activo" />
          <BaseInput v-model="assetName" />
        </div>
        <div>
          <BaseLabel label="Ubicación" />
          <BaseInput v-model="assetLocation" />
        </div>
        <BaseSwitch v-model="isMonitored" label="Monitoreo SNMP activo" />
      </div>
    </DetailDrawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import type { DrawerPosition } from '@/components/base/BaseDrawer.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import DetailDrawer from '@/components/shared/DetailDrawer.vue'

const isOpen = ref(false)
const position = ref<DrawerPosition>('right')
const assetName = ref('Servidor Dell PowerEdge R750')
const assetLocation = ref('Zona B · Rack 01')
const isMonitored = ref(true)

const openDrawer = (pos: DrawerPosition) => {
  position.value = pos
  isOpen.value = true
}
</script>
