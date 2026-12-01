<template>
  <div class="space-y-5">
    <!-- Top Summary & Progress Bar -->
    <div
      class="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-theme-sm sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <div class="flex flex-wrap items-center gap-3">
        <div
          class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
        >
          <Columns3 class="h-5 w-5" />
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-sm font-semibold text-gray-800 dark:text-white/90">
              Operaciones TI · Sprint Q4
            </h2>
            <BaseBadge color="primary" variant="light" size="sm">
              {{ totalTasks }} tareas
            </BaseBadge>
            <BaseBadge v-if="highPriorityCount > 0" color="error" variant="light" size="sm">
              {{ highPriorityCount }} críticas
            </BaseBadge>
          </div>
          <p class="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
            Arrastra tarjetas entre columnas o haz clic en cualquiera para ver y editar su detalle.
          </p>
        </div>
      </div>

      <div class="flex items-center gap-4">
        <div class="w-36 sm:w-44">
          <div class="mb-1 flex items-center justify-between text-xs">
            <span class="text-gray-500 dark:text-gray-400">Progreso</span>
            <span class="font-semibold text-gray-800 dark:text-white/90">{{ completionPct }}%</span>
          </div>
          <BaseProgressBar :value="completionPct" color="success" size="sm" />
        </div>

        <BaseButton size="sm" variant="primary" @click="openCreateModal('todo')">
          <Plus class="h-4 w-4" />
          Nueva tarea
        </BaseButton>
      </div>
    </div>

    <!-- Filter Bar -->
    <FilterBar
      v-model:search="searchQuery"
      search-placeholder="Buscar por código, título o responsable..."
      :total-count="visibleTasksCount"
      :has-active-filters="Boolean(searchQuery || priorityFilter || categoryFilter)"
      @clear="clearFilters"
    >
      <template #filters>
        <div class="w-40">
          <BaseSelect
            v-model="priorityFilter"
            :options="priorityFilterOptions"
            placeholder="Prioridad"
          />
        </div>
        <div class="w-44">
          <BaseSelect
            v-model="categoryFilter"
            :options="categoryFilterOptions"
            placeholder="Categoría"
          />
        </div>
      </template>
    </FilterBar>

    <!-- Kanban Board -->
    <BaseKanban
      :columns="filteredColumns"
      @update:columns="handleColumnsUpdate"
      @card-click="openTaskDetail"
    >
      <template #column-actions="{ columnId }">
        <button
          type="button"
          title="Agregar tarea en esta columna"
          class="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-200/70 hover:text-gray-700 dark:hover:bg-white/10 dark:hover:text-white"
          @click.stop="openCreateModal(columnId)"
        >
          <Plus class="h-4 w-4" />
        </button>
      </template>

      <template #card="{ card }">
        <div class="space-y-2.5">
          <!-- Top Row: Category + Priority + Drag Grip -->
          <div class="flex items-center justify-between gap-2">
            <span
              :class="[
                'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium',
                categoryPillClass(card.category),
              ]"
            >
              <Layers class="h-3 w-3" />
              {{ card.category }}
            </span>

            <div class="flex items-center gap-1.5">
              <span
                :class="[
                  'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                  priorityPillClass(card.priority),
                ]"
              >
                <Flame v-if="card.priority === 'Alta'" class="h-3 w-3" />
                <ArrowUpRight v-else-if="card.priority === 'Media'" class="h-3 w-3" />
                <CheckCircle2 v-else class="h-3 w-3" />
                {{ card.priority }}
              </span>
              <GripVertical
                class="h-3.5 w-3.5 text-gray-300 opacity-0 transition-opacity group-hover:opacity-100 dark:text-gray-600"
              />
            </div>
          </div>

          <!-- Title & Description -->
          <div>
            <p class="text-sm font-semibold leading-snug text-gray-800 dark:text-white/90">
              {{ card.title }}
            </p>
            <p
              v-if="card.description"
              class="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400"
            >
              {{ card.description }}
            </p>
          </div>

          <!-- Subtasks & Due Date -->
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span
              v-if="card.subtasksTotal > 0"
              class="inline-flex items-center gap-1 rounded-md bg-gray-100 px-1.5 py-0.5 font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300"
            >
              <CheckSquare class="h-3 w-3 text-brand-500" />
              {{ card.subtasksDone }}/{{ card.subtasksTotal }}
            </span>

            <span
              :class="[
                'inline-flex items-center gap-1 font-medium',
                card.overdue
                  ? 'text-error-600 dark:text-error-400'
                  : 'text-gray-400 dark:text-gray-500',
              ]"
            >
              <Calendar class="h-3 w-3" />
              {{ card.dueDate }}
            </span>
          </div>

          <!-- Footer: Code, Avatar & Activity Counters -->
          <div
            class="flex items-center justify-between border-t border-gray-100 pt-2.5 dark:border-gray-800"
          >
            <div class="flex items-center gap-2">
              <BaseAvatar :src="card.avatar" :alt="card.owner" size="xsmall" />
              <span class="font-mono text-[11px] font-medium text-gray-400 dark:text-gray-500">
                {{ card.code }}
              </span>
            </div>

            <div class="flex items-center gap-2.5 text-[11px] text-gray-400 dark:text-gray-500">
              <span v-if="card.comments > 0" class="inline-flex items-center gap-1">
                <MessageSquare class="h-3 w-3" />
                {{ card.comments }}
              </span>
              <span v-if="card.attachments > 0" class="inline-flex items-center gap-1">
                <Paperclip class="h-3 w-3" />
                {{ card.attachments }}
              </span>
            </div>
          </div>
        </div>
      </template>
    </BaseKanban>

    <!-- Create Task Modal -->
    <BaseModal v-model:is-open="createModalOpen" title="Nueva Tarea TI" size="md">
      <template #body>
        <div class="space-y-4">
          <div>
            <BaseLabel label="Título de la tarea" />
            <BaseInput v-model="newTask.title" placeholder="Ej. Revisar UPS del Rack Principal" />
          </div>
          <div>
            <BaseLabel label="Descripción" />
            <BaseTextarea
              v-model="newTask.description"
              :rows="3"
              placeholder="Detalles técnicos o criterios de aceptación..."
            />
          </div>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <BaseLabel label="Prioridad" />
              <BaseSelect v-model="newTask.priority" :options="priorityOptions" />
            </div>
            <div>
              <BaseLabel label="Categoría" />
              <BaseSelect v-model="newTask.category" :options="categoryOptions" />
            </div>
          </div>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <BaseLabel label="Columna" />
              <BaseSelect v-model="newTask.columnId" :options="columnOptions" />
            </div>
            <div>
              <BaseLabel label="Fecha límite" />
              <BaseDatePicker v-model="newTask.dueDate" />
            </div>
          </div>
        </div>
      </template>
      <template #actions>
        <BaseButton variant="outline" @click="createModalOpen = false"> Cancelar </BaseButton>
        <BaseButton variant="primary" :disabled="!newTask.title.trim()" @click="createTask">
          Crear tarea
        </BaseButton>
      </template>
    </BaseModal>

    <!-- Task Detail Drawer -->
    <DetailDrawer
      v-model:is-open="detailOpen"
      :title="editingTask?.code ?? 'Detalle de Tarea'"
      :subtitle="editingTask ? `${editingTask.category} · ${editingTask.owner}` : ''"
      confirm-text="Guardar cambios"
      @confirm="saveTaskChanges"
    >
      <div v-if="editingTask" class="space-y-4">
        <div>
          <BaseLabel label="Título" />
          <BaseInput v-model="editingTask.title" />
        </div>
        <div>
          <BaseLabel label="Descripción" />
          <BaseTextarea v-model="editingTask.description" :rows="4" />
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <BaseLabel label="Estado / Columna" />
            <BaseSelect v-model="editingColumnId" :options="columnOptions" />
          </div>
          <div>
            <BaseLabel label="Prioridad" />
            <BaseSelect v-model="editingTask.priority" :options="priorityOptions" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <BaseLabel label="Categoría" />
            <BaseSelect v-model="editingTask.category" :options="categoryOptions" />
          </div>
          <div>
            <BaseLabel label="Responsable" />
            <BaseInput v-model="editingTask.owner" />
          </div>
        </div>

        <div class="border-t border-gray-100 pt-4 dark:border-gray-800">
          <BaseButton size="sm" variant="danger" @click="confirmDeleteTask">
            <Trash2 class="h-3.5 w-3.5" />
            Eliminar tarea
          </BaseButton>
        </div>
      </div>
    </DetailDrawer>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CheckSquare,
  Columns3,
  Flame,
  GripVertical,
  Layers,
  MessageSquare,
  Paperclip,
  Plus,
  Trash2,
} from '@lucide/vue'
import BaseAvatar from '@/components/base/BaseAvatar.vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseDatePicker from '@/components/base/BaseDatePicker.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseKanban, { type KanbanColumn } from '@/components/base/BaseKanban.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseModal from '@/components/base/BaseModal.vue'
import BaseProgressBar from '@/components/base/BaseProgressBar.vue'
import BaseSelect from '@/components/base/BaseSelect.vue'
import BaseTextarea from '@/components/base/BaseTextarea.vue'
import DetailDrawer from '@/components/shared/DetailDrawer.vue'
import FilterBar from '@/components/shared/FilterBar.vue'
import { useDialog } from '@/composables/useDialog'
import { useToast } from '@/composables/useToast'

type Priority = 'Alta' | 'Media' | 'Baja'
type Category = 'Infraestructura' | 'Seguridad' | 'Redes' | 'Soporte'

interface TaskCard {
  id: string
  code: string
  title: string
  description: string
  priority: Priority
  category: Category
  owner: string
  avatar: string
  dueDate: string
  overdue?: boolean
  subtasksDone: number
  subtasksTotal: number
  comments: number
  attachments: number
}

const toast = useToast()
const dialog = useDialog()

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
        description: 'Verificar códigos QR, cargadores y estados de asignación en almacén.',
        priority: 'Alta',
        category: 'Soporte',
        owner: 'Carlos Pérez',
        avatar: '/images/user/user-01.jpg',
        dueDate: 'Hoy',
        overdue: true,
        subtasksDone: 2,
        subtasksTotal: 4,
        comments: 3,
        attachments: 2,
      },
      {
        id: 't2',
        code: 'TI-104',
        title: 'Actualizar firmware switches Core',
        description: 'Ventana de mantenimiento programada para Rack B2 con respaldo previo.',
        priority: 'Media',
        category: 'Redes',
        owner: 'Ana Torres',
        avatar: '/images/user/user-02.jpg',
        dueDate: '04 Dic',
        subtasksDone: 0,
        subtasksTotal: 3,
        comments: 1,
        attachments: 1,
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
        title: 'Mantenimiento Servidor PowerEdge R750',
        description: 'Reemplazo de disco NVMe degradado y reconstrucción de arreglo RAID-10.',
        priority: 'Alta',
        category: 'Infraestructura',
        owner: 'Luis Gómez',
        avatar: '/images/user/user-03.jpg',
        dueDate: '02 Dic',
        subtasksDone: 3,
        subtasksTotal: 4,
        comments: 5,
        attachments: 3,
      },
      {
        id: 't6',
        code: 'TI-106',
        title: 'Configurar VLAN invitados',
        description: 'Aislar tráfico Wi-Fi corporativo del segmento de visitas.',
        priority: 'Media',
        category: 'Redes',
        owner: 'Jorge Ruiz',
        avatar: '/images/user/user-05.jpg',
        dueDate: '06 Dic',
        subtasksDone: 1,
        subtasksTotal: 2,
        comments: 2,
        attachments: 0,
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
        title: 'Auditoría de accesos VPN y 2FA',
        description: 'Revocar credenciales inactivas del trimestre y validar tokens OTP.',
        priority: 'Baja',
        category: 'Seguridad',
        owner: 'María Silva',
        avatar: '/images/user/user-04.jpg',
        dueDate: '05 Dic',
        subtasksDone: 4,
        subtasksTotal: 4,
        comments: 4,
        attachments: 2,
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
        title: 'Backup automático diario validado',
        description: 'Política de retención de 30 días y prueba de restauración exitosa.',
        priority: 'Media',
        category: 'Infraestructura',
        owner: 'Sofía Castro',
        avatar: '/images/user/user-06.jpg',
        dueDate: '29 Nov',
        subtasksDone: 3,
        subtasksTotal: 3,
        comments: 2,
        attachments: 1,
      },
    ],
  },
])

// Filters
const searchQuery = ref('')
const priorityFilter = ref('')
const categoryFilter = ref('')

const priorityOptions = [
  { value: 'Alta', label: 'Alta' },
  { value: 'Media', label: 'Media' },
  { value: 'Baja', label: 'Baja' },
]

const priorityFilterOptions = [{ value: '', label: 'Todas las prioridades' }, ...priorityOptions]

const categoryOptions = [
  { value: 'Infraestructura', label: 'Infraestructura' },
  { value: 'Seguridad', label: 'Seguridad' },
  { value: 'Redes', label: 'Redes' },
  { value: 'Soporte', label: 'Soporte' },
]

const categoryFilterOptions = [{ value: '', label: 'Todas las categorías' }, ...categoryOptions]

const columnOptions = computed(() => columns.value.map((c) => ({ value: c.id, label: c.title })))

const matchesFilters = (card: TaskCard) => {
  const q = searchQuery.value.trim().toLowerCase()
  const matchQ =
    !q ||
    card.title.toLowerCase().includes(q) ||
    card.code.toLowerCase().includes(q) ||
    card.owner.toLowerCase().includes(q)
  const matchP = !priorityFilter.value || card.priority === priorityFilter.value
  const matchC = !categoryFilter.value || card.category === categoryFilter.value
  return matchQ && matchP && matchC
}

const filteredColumns = computed<KanbanColumn<TaskCard>[]>(() =>
  columns.value.map((col) => ({
    ...col,
    items: col.items.filter(matchesFilters),
  })),
)

const totalTasks = computed(() => columns.value.reduce((acc, c) => acc + c.items.length, 0))
const visibleTasksCount = computed(() =>
  filteredColumns.value.reduce((acc, c) => acc + c.items.length, 0),
)
const highPriorityCount = computed(() =>
  columns.value.reduce(
    (acc, c) => acc + c.items.filter((i) => i.priority === 'Alta' && c.id !== 'done').length,
    0,
  ),
)
const completionPct = computed(() => {
  if (totalTasks.value === 0) return 0
  const doneCount = columns.value.find((c) => c.id === 'done')?.items.length ?? 0
  return Math.round((doneCount / totalTasks.value) * 100)
})

const clearFilters = () => {
  searchQuery.value = ''
  priorityFilter.value = ''
  categoryFilter.value = ''
}

const handleColumnsUpdate = (nextFiltered: KanbanColumn<TaskCard>[]) => {
  if (!searchQuery.value && !priorityFilter.value && !categoryFilter.value) {
    columns.value = nextFiltered
    return
  }
  const visibleIds = new Set(nextFiltered.flatMap((c) => c.items.map((i) => i.id)))
  columns.value = columns.value.map((col) => {
    const updatedCol = nextFiltered.find((c) => c.id === col.id)
    const hidden = col.items.filter((i) => !visibleIds.has(i.id))
    return { ...col, items: [...(updatedCol?.items ?? []), ...hidden] }
  })
}

// Create Modal
const createModalOpen = ref(false)
const newTask = reactive({
  title: '',
  description: '',
  priority: 'Media' as Priority,
  category: 'Soporte' as Category,
  columnId: 'todo',
  dueDate: new Date().toISOString().split('T')[0],
})

const openCreateModal = (columnId: string) => {
  newTask.title = ''
  newTask.description = ''
  newTask.priority = 'Media'
  newTask.category = 'Soporte'
  newTask.columnId = columnId
  createModalOpen.value = true
}

const createTask = () => {
  if (!newTask.title.trim()) return
  const nextNum = 107 + totalTasks.value
  const card: TaskCard = {
    id: `t-${Date.now()}`,
    code: `TI-${nextNum}`,
    title: newTask.title.trim(),
    description: newTask.description.trim(),
    priority: newTask.priority,
    category: newTask.category,
    owner: 'Equipo TI',
    avatar: '/images/user/user-01.jpg',
    dueDate: newTask.dueDate || 'Sin fecha',
    subtasksDone: 0,
    subtasksTotal: 0,
    comments: 0,
    attachments: 0,
  }
  columns.value = columns.value.map((c) =>
    c.id === newTask.columnId ? { ...c, items: [card, ...c.items] } : c,
  )
  createModalOpen.value = false
  toast.success(`Tarea ${card.code} creada correctamente.`)
}

// Detail Drawer
const detailOpen = ref(false)
const editingTask = ref<TaskCard | null>(null)
const originalColumnId = ref('')
const editingColumnId = ref('')

const openTaskDetail = (card: TaskCard, columnId: string) => {
  editingTask.value = { ...card }
  originalColumnId.value = columnId
  editingColumnId.value = columnId
  detailOpen.value = true
}

const saveTaskChanges = () => {
  if (!editingTask.value) return
  const updated = { ...editingTask.value }
  columns.value = columns.value.map((col) => {
    const without = col.items.filter((i) => i.id !== updated.id)
    if (col.id === editingColumnId.value) {
      if (originalColumnId.value === editingColumnId.value) {
        return { ...col, items: col.items.map((i) => (i.id === updated.id ? updated : i)) }
      }
      return { ...col, items: [updated, ...without] }
    }
    return { ...col, items: without }
  })
  detailOpen.value = false
  toast.success(`Tarea ${updated.code} actualizada.`)
}

const confirmDeleteTask = async () => {
  if (!editingTask.value) return
  const ok = await dialog.confirm({
    title: `¿Eliminar ${editingTask.value.code}?`,
    description: 'Esta tarea se eliminará permanentemente del tablero Kanban.',
    confirmLabel: 'Sí, eliminar',
    cancelLabel: 'Cancelar',
    destructive: true,
  })
  if (!ok) return
  const id = editingTask.value.id
  columns.value = columns.value.map((col) => ({
    ...col,
    items: col.items.filter((i) => i.id !== id),
  }))
  detailOpen.value = false
  toast.info('Tarea eliminada del tablero.')
}

// Visual Helpers
const priorityPillClass = (priority: Priority) => {
  if (priority === 'Alta') {
    return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400'
  }
  if (priority === 'Media') {
    return 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400'
  }
  return 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400'
}

const categoryPillClass = (category: Category) => {
  const map: Record<Category, string> = {
    Infraestructura: 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400',
    Seguridad: 'bg-purple-50 text-purple-600 dark:bg-purple-500/15 dark:text-purple-400',
    Redes: 'bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400',
    Soporte: 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300',
  }
  return map[category]
}
</script>
