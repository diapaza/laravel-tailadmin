<template>
  <AdminLayout>
    <PageBreadcrumb :page-title="currentPageTitle" />
    <div
      class="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <div class="custom-calendar">
        <FullCalendar ref="calendarRef" class="min-h-screen" :options="calendarOptions" />
      </div>

      <!-- Modal -->
      <BaseModal
        v-model:is-open="isOpen"
        :title="selectedEvent ? 'Edit Event' : 'Add Event'"
        size="lg"
        content-class="rounded-3xl"
        @close="resetModalFields"
      >
        <template #body>
          <p class="text-sm text-gray-500 dark:text-gray-400">
            Plan your next big moment: schedule or edit an event to stay on track
          </p>

          <div class="mt-8">
            <div>
              <BaseLabel label="Event Title" />
              <BaseInput v-model="eventTitle" type="text" />
            </div>

            <div class="mt-6">
              <BaseLabel label="Event Color" />
              <BaseRadio
                v-model="eventLevel"
                name="event-level"
                :options="eventColorOptions"
                class-name="!space-y-0 flex flex-wrap items-center gap-4 sm:gap-5"
                option-class="text-gray-700 dark:text-gray-400"
              />
            </div>

            <div class="mt-6">
              <BaseLabel label="Enter Start Date" />
              <BaseInput v-model="eventStartDate" type="date" />
            </div>

            <div class="mt-6">
              <BaseLabel label="Enter End Date" />
              <BaseInput v-model="eventEndDate" type="date" />
            </div>
          </div>
        </template>
        <template #actions>
          <BaseButton variant="outline" @click="closeModal"> Close </BaseButton>
          <BaseButton variant="primary" @click="handleAddOrUpdateEvent">
            {{ selectedEvent ? 'Update Changes' : 'Add Event' }}
          </BaseButton>
          <BaseButton v-if="selectedEvent" variant="danger" @click="handleDeleteEvent">
            Delete Event
          </BaseButton>
        </template>
      </BaseModal>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import PageBreadcrumb from '@/components/shared/PageBreadcrumb.vue'
import BaseModal from '@/components/base/BaseModal.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseInput from '@/components/base/BaseInput.vue'
import BaseRadio from '@/components/base/BaseRadio.vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import interactionPlugin from '@fullcalendar/interaction'
import type {
  CalendarOptions,
  DateSelectArg,
  EventClickArg,
  EventContentArg,
  EventInput,
} from '@fullcalendar/core'

interface CalendarEventItem extends EventInput {
  id: string
  title: string
  start: string
  end?: string
  allDay?: boolean
  extendedProps: {
    calendar: string
  }
}

const currentPageTitle = ref('Calendar')

const calendarRef = ref<InstanceType<typeof FullCalendar> | null>(null)
const isOpen = ref(false)
const selectedEvent = ref<{ id: string } | null>(null)
const eventTitle = ref('')
const eventStartDate = ref('')
const eventEndDate = ref('')
const eventLevel = ref('Primary')
const events = ref<CalendarEventItem[]>([])

const eventColorOptions = [
  { value: 'Danger', label: 'Danger' },
  { value: 'Success', label: 'Success' },
  { value: 'Primary', label: 'Primary' },
  { value: 'Warning', label: 'Warning' },
]

onMounted(() => {
  events.value = [
    {
      id: '1',
      title: 'Event Conf.',
      start: new Date().toISOString().split('T')[0],
      extendedProps: { calendar: 'Danger' },
    },
    {
      id: '2',
      title: 'Meeting',
      start: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      extendedProps: { calendar: 'Success' },
    },
    {
      id: '3',
      title: 'Workshop',
      start: new Date(Date.now() + 172800000).toISOString().split('T')[0],
      end: new Date(Date.now() + 259200000).toISOString().split('T')[0],
      extendedProps: { calendar: 'Primary' },
    },
  ]
})

const openModal = () => {
  isOpen.value = true
}

const closeModal = () => {
  isOpen.value = false
  resetModalFields()
}

const resetModalFields = () => {
  eventTitle.value = ''
  eventStartDate.value = ''
  eventEndDate.value = ''
  eventLevel.value = 'Primary'
  selectedEvent.value = null
}

const handleDateSelect = (selectInfo: DateSelectArg) => {
  resetModalFields()
  eventStartDate.value = selectInfo.startStr
  eventEndDate.value = selectInfo.endStr || selectInfo.startStr
  openModal()
}

const handleEventClick = (clickInfo: EventClickArg) => {
  const event = clickInfo.event
  selectedEvent.value = { id: event.id }
  eventTitle.value = event.title
  eventStartDate.value = event.start?.toISOString().split('T')[0] || ''
  eventEndDate.value = event.end?.toISOString().split('T')[0] || ''
  eventLevel.value = (event.extendedProps.calendar as string) || 'Primary'
  openModal()
}

const handleAddOrUpdateEvent = () => {
  if (selectedEvent.value) {
    const selectedId = selectedEvent.value.id
    events.value = events.value.map((event) =>
      event.id === selectedId
        ? {
            ...event,
            title: eventTitle.value,
            start: eventStartDate.value,
            end: eventEndDate.value,
            extendedProps: { calendar: eventLevel.value },
          }
        : event,
    )
  } else {
    const newEvent: CalendarEventItem = {
      id: Date.now().toString(),
      title: eventTitle.value,
      start: eventStartDate.value,
      end: eventEndDate.value,
      allDay: true,
      extendedProps: { calendar: eventLevel.value },
    }
    events.value.push(newEvent)
  }
  closeModal()
}

const handleDeleteEvent = () => {
  if (selectedEvent.value) {
    const selectedId = selectedEvent.value.id
    events.value = events.value.filter((event) => event.id !== selectedId)
    closeModal()
  }
}

const renderEventContent = (eventInfo: EventContentArg) => {
  const calendar = String(eventInfo.event.extendedProps.calendar || 'primary').toLowerCase()
  const container = document.createElement('div')
  container.className = `event-fc-color flex fc-event-main fc-bg-${calendar} p-1 rounded-sm`

  const dot = document.createElement('div')
  dot.className = 'fc-daygrid-event-dot'

  const time = document.createElement('div')
  time.className = 'fc-event-time'
  time.textContent = eventInfo.timeText

  const title = document.createElement('div')
  title.className = 'fc-event-title'
  title.textContent = eventInfo.event.title

  container.append(dot, time, title)
  return { domNodes: [container] }
}

const calendarOptions = computed<CalendarOptions>(() => ({
  plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
  initialView: 'dayGridMonth',
  headerToolbar: {
    left: 'prev,next addEventButton',
    center: 'title',
    right: 'dayGridMonth,timeGridWeek,timeGridDay',
  },
  events: events.value,
  selectable: true,
  select: handleDateSelect,
  eventClick: handleEventClick,
  eventContent: renderEventContent,
  customButtons: {
    addEventButton: {
      text: 'Add Event +',
      click: openModal,
    },
  },
}))
</script>
