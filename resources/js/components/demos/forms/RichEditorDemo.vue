<template>
  <div class="space-y-4">
    <BaseRichEditor v-model="content" min-height="260px" />

    <div class="flex flex-wrap items-center justify-between gap-2">
      <BaseButton size="sm" variant="outline" @click="showHtml = !showHtml">
        {{ showHtml ? 'Ocultar HTML' : 'Ver salida HTML' }}
      </BaseButton>
      <BaseCopyButton :text="content" label="Copiar HTML" copied-label="HTML copiado" />
    </div>

    <pre
      v-if="showHtml"
      class="max-h-48 overflow-auto rounded-xl border border-gray-200 bg-gray-50 p-3.5 font-mono text-xs text-gray-700 custom-scrollbar dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300"
      >{{ content }}</pre
    >
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseCopyButton from '@/components/base/BaseCopyButton.vue'
import BaseRichEditor from '@/components/base/BaseRichEditor.vue'

const showHtml = ref(false)
const content = ref(`
<h2>Informe de Auditoría de Equipos TI</h2>
<p>Resumen ejecutivo del inventario en <strong>Almacén Central</strong> con soporte para <em>cursiva</em>, <u>subrayado</u>, <s>tachado</s> y <code>código inline</code>.</p>
<ul>
  <li>Verificación de etiquetas QR en Zona A y Zona B.</li>
  <li>Actualización de estado de garantía y responsables.</li>
</ul>
<table>
  <tbody>
    <tr>
      <th>Código</th>
      <th>Equipo</th>
      <th>Estado</th>
    </tr>
    <tr>
      <td>INV-LPT-01</td>
      <td>Laptop ThinkPad X1 Carbon</td>
      <td>Disponible</td>
    </tr>
    <tr>
      <td>INV-SRV-01</td>
      <td>Servidor Dell PowerEdge R750</td>
      <td>Asignado</td>
    </tr>
  </tbody>
</table>
`)
</script>
