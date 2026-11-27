<template>
  <div class="space-y-5">
    <div>
      <BaseSlider
        v-model="cpuThreshold"
        label="Umbral de alerta CPU"
        :min="10"
        :max="100"
        :step="5"
        unit="%"
      />
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div>
        <BaseLabel label="Cantidad en stock" />
        <BaseNumberInput v-model="stockQty" :min="0" :max="500" :step="1" suffix="u." />
      </div>
      <div>
        <BaseLabel label="Precio unitario" />
        <BaseNumberInput v-model="unitPrice" :min="0" :step="10" prefix="$" />
      </div>
    </div>

    <div>
      <BaseLabel label="Etiquetas del activo (Enter o coma)" />
      <BaseTagInput v-model="assetTags" :max-tags="6" placeholder="Agregar etiqueta..." />
    </div>

    <div>
      <BaseLabel label="Fecha de auditoría (DatePicker con presets)" />
      <BaseDatePicker v-model="auditDate" />
    </div>

    <div>
      <BaseLabel label="Color de etiqueta / zona" />
      <BaseColorPicker v-model="zoneColor" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseColorPicker from '@/components/base/BaseColorPicker.vue'
import BaseDatePicker from '@/components/base/BaseDatePicker.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseNumberInput from '@/components/base/BaseNumberInput.vue'
import BaseSlider from '@/components/base/BaseSlider.vue'
import BaseTagInput from '@/components/base/BaseTagInput.vue'

const cpuThreshold = ref(75)
const stockQty = ref(24)
const unitPrice = ref(450)
const assetTags = ref(['TI', 'Almacén A', 'Garantía'])
const auditDate = ref(new Date().toISOString().split('T')[0])
const zoneColor = ref('#465FFF')
</script>
