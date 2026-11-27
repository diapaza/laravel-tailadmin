<template>
  <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
    <ComponentCard title="Accordion Simple (Una sección abierta)">
      <FaqAccordion :items="faqItems" :default-open="['q1']" />
    </ComponentCard>

    <ComponentCard title="Accordion Múltiple">
      <FaqAccordion :items="faqItems" multiple :default-open="['q1', 'q2']" />
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import type { AccordionItem } from '@/components/base/BaseAccordion.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import FaqAccordion from '@/components/shared/FaqAccordion.vue'

const faqItems: AccordionItem[] = [
  {
    key: 'q1',
    title: '¿Cómo se organizan los componentes UI?',
    subtitle: 'Arquitectura por capas',
    content:
      'Los primitivos puros viven en components/base/, las composiciones reutilizables en components/shared/ y los casos de uso o ejemplos en components/demos/.',
  },
  {
    key: 'q2',
    title: '¿Cómo abrir la paleta de comandos rápida?',
    subtitle: 'Navegación por teclado',
    content:
      'Presiona Ctrl + K (o Cmd + K en macOS) desde cualquier vista para buscar y navegar instantáneamente entre páginas.',
  },
  {
    key: 'q3',
    title: '¿Soporta modo oscuro automáticamente?',
    subtitle: 'Tailwind CSS v4',
    content:
      'Todos los componentes utilizan tokens semánticos y variantes dark: sincronizadas con el ThemeProvider.',
  },
  {
    key: 'q4',
    title: 'Sección deshabilitada (ejemplo)',
    content: 'Este contenido no se despliega porque el ítem está deshabilitado.',
    disabled: true,
  },
]
</script>
