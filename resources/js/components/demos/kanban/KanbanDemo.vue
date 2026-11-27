<template>
  <div class="space-y-4">
    <ComponentCard title="Tablero Kanban de Operaciones TI (Drag & Drop)">
      <BaseKanban v-model:columns="columns">
        <template #card="{ card }">
          <div class="flex items-start justify-between gap-2">
            <p class="text-sm font-semibold text-gray-800 dark:text-white/90">
              {{ card.title }}
            </p>
            <BaseBadge :color="priorityColor(card.priority)" variant="light" size="sm">
              {{ card.priority }}
            </BaseBadge>
          </div>
          <p v-if="card.description" class="mt-1.5 text-xs text-gray-500 dark:text-gray-400">
            {{ card.description }}
          </p>
          <div class="mt-3 flex items-center justify-between text-[11px] text-gray-400">
            <span class="font-mono">{{ card.code }}</span>
            <span>{{ card.owner }}</span>
          </div>
        </template>
      </BaseKanban>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseKanban, { type KanbanColumn } from '@/components/base/BaseKanban.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'

interface TaskCard {
  id: string
  code: string
  title: string
  description: string
  priority: 'Alta' | 'Media' | 'Baja'
  owner: string
}

const columns = ref<KanbanColumn<TaskCard>[]>([
  {
    id: 'todo',
    title: 'Pendiente',
    color: '#64748B',
    items: [
      {
        id: 't1',
        code: 'TI-101',
        title: 'Inventario de laptops Zona A',
        description: 'Verificar códigos QR y estados de asignación.',
        priority: 'Alta',
        owner: 'Carlos P.',
      },
      {
        id: 't2',
        code: 'TI-104',
        title: 'Actualizar firmware switches',
        description: 'Switch Core Rack B2 en ventana nocturna.',
        priority: 'Media',
        owner: 'Ana T.',
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'En Progreso',
    color: '#465FFF',
    items: [
      {
        id: 't3',
        code: 'TI-098',
        title: 'Mantenimiento Servidor R750',
        description: 'Cambio de disco NVMe y verificación RAID.',
        priority: 'Alta',
        owner: 'Luis G.',
      },
    ],
  },
  {
    id: 'review',
    title: 'En Revisión',
    color: '#F59E0B',
    items: [
      {
        id: 't4',
        code: 'TI-095',
        title: 'Auditoría de accesos VPN',
        description: 'Revisión de usuarios inactivos del trimestre.',
        priority: 'Baja',
        owner: 'María S.',
      },
    ],
  },
  {
    id: 'done',
    title: 'Completado',
    color: '#10B981',
    items: [
      {
        id: 't5',
        code: 'TI-090',
        title: 'Backup automático diario',
        description: 'Política de retención de 30 días validada.',
        priority: 'Media',
        owner: 'Soporte TI',
      },
    ],
  },
])

const priorityColor = (priority: TaskCard['priority']) => {
  if (priority === 'Alta') return 'error'
  if (priority === 'Media') return 'warning'
  return 'success'
}
</script>
