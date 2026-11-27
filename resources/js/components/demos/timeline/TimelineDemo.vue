<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <!-- Basic Timeline -->
      <ComponentCard title="Basic">
        <BaseTimeline :events="basicEvents" />
      </ComponentCard>

      <!-- Opposite Content & Ring Markers -->
      <ComponentCard title="Opposite Content & Ring Markers">
        <BaseTimeline :events="ringEvents" marker-variant="ring">
          <template #opposite="{ event }">
            <span class="text-theme-xs font-medium text-gray-400 dark:text-gray-500">
              {{ event.date }}
            </span>
          </template>
        </BaseTimeline>
      </ComponentCard>
    </div>

    <!-- Horizontal Timeline -->
    <ComponentCard title="Horizontal Roadmap">
      <BaseTimeline :events="horizontalEvents" layout="horizontal" marker-variant="icon" />
    </ComponentCard>

    <!-- Rich Event Cards & Styled Markers (Shared) -->
    <OrderTrackingTimeline :events="orderEvents" @action="handleOrderAction" />

    <!-- Real-Time Activity Stream (Shared) -->
    <ActivityStreamTimeline :events="activityEvents" @simulate="simulateLiveEvent" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { toast } from 'vue-sonner'
import BaseTimeline, { type TimelineEvent } from '@/components/base/BaseTimeline.vue'
import ActivityStreamTimeline from '@/components/shared/ActivityStreamTimeline.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import OrderTrackingTimeline from '@/components/shared/OrderTrackingTimeline.vue'
import { BoxIcon, CheckIcon, FlagIcon, SendIcon, SettingsIcon, SuccessIcon } from '@/icons'

const basicEvents: TimelineEvent[] = [
  {
    id: 1,
    title: 'Order Placed',
    date: 'Nov 27, 2026 · 09:15 AM',
    description: 'Order #ORD-8941 was received and payment was authorized.',
    color: 'primary',
  },
  {
    id: 2,
    title: 'Processing in Warehouse',
    date: 'Nov 27, 2026 · 11:40 AM',
    description: 'Items picked, verified, and packed for shipment.',
    color: 'info',
  },
  {
    id: 3,
    title: 'Out for Delivery',
    date: 'Nov 27, 2026 · 03:20 PM',
    description: 'Package handed over to courier partner.',
    color: 'warning',
  },
  {
    id: 4,
    title: 'Delivered',
    date: 'Nov 27, 2026 · 06:05 PM',
    description: 'Signed and received at front desk.',
    color: 'success',
  },
]

const ringEvents: TimelineEvent[] = [
  {
    id: 'r1',
    title: 'Design Kickoff',
    date: '09:00 AM',
    description: 'Reviewed component architecture and Tailwind v4 tokens.',
    color: 'primary',
  },
  {
    id: 'r2',
    title: 'API Integration',
    date: '11:30 AM',
    description: 'Connected Laravel endpoints with Pinia & Vue composables.',
    color: 'info',
  },
  {
    id: 'r3',
    title: 'QA & Accessibility Audit',
    date: '02:15 PM',
    description: 'Verified keyboard navigation, contrast, and dark mode.',
    color: 'warning',
  },
  {
    id: 'r4',
    title: 'Production Release',
    date: '05:00 PM',
    description: 'Deployed v2.5.0 with zero downtime.',
    color: 'success',
  },
]

const horizontalEvents: TimelineEvent[] = [
  {
    id: 'h1',
    title: 'Discovery',
    date: 'Q1 2026',
    description: 'User research & specs',
    color: 'success',
    icon: CheckIcon,
  },
  {
    id: 'h2',
    title: 'Prototype',
    date: 'Q2 2026',
    description: 'Interactive UI kit',
    color: 'success',
    icon: SettingsIcon,
  },
  {
    id: 'h3',
    title: 'Beta Rollout',
    date: 'Q3 2026',
    description: 'Early adopter feedback',
    color: 'primary',
    icon: SendIcon,
  },
  {
    id: 'h4',
    title: 'GA Launch',
    date: 'Q4 2026',
    description: 'Global availability',
    color: 'info',
    icon: FlagIcon,
  },
]

const orderEvents: TimelineEvent[] = [
  {
    id: 'o1',
    title: 'Order Confirmed',
    date: 'Nov 25, 2026 · 10:30 AM',
    description: 'Payment of $2,399.00 confirmed via Stripe for MacBook Pro 13".',
    color: 'primary',
    badge: 'Confirmed',
    icon: BoxIcon,
    meta: { actionLabel: 'View Invoice' },
  },
  {
    id: 'o2',
    title: 'Quality Inspection Passed',
    date: 'Nov 26, 2026 · 01:15 PM',
    description: 'Hardware diagnostics and packaging checklist completed.',
    color: 'info',
    badge: 'Verified',
    icon: SettingsIcon,
  },
  {
    id: 'o3',
    title: 'Dispatched via Express Courier',
    date: 'Nov 26, 2026 · 05:45 PM',
    description: 'Tracking number #TRK-9938412 is active and in transit.',
    color: 'warning',
    badge: 'In Transit',
    icon: SendIcon,
    meta: { actionLabel: 'Track Package' },
  },
  {
    id: 'o4',
    title: 'Delivered Successfully',
    date: 'Nov 27, 2026 · 11:20 AM',
    description: 'Delivered to Phoenix, Arizona and signed by recipient.',
    color: 'success',
    badge: 'Completed',
    icon: SuccessIcon,
  },
]

const activityEvents = ref<TimelineEvent[]>([
  {
    id: 'a1',
    title: 'merged pull request',
    date: 'Just now',
    color: 'success',
    badge: 'Merged',
    avatar: '/images/user/user-01.jpg',
    description: 'feat(base): add BaseTimeline and ActivityStreamTimeline components',
    meta: { user: 'Elena Rostova', target: '#412' },
  },
  {
    id: 'a2',
    title: 'commented on',
    date: '12 min ago',
    color: 'primary',
    badge: 'Review',
    avatar: '/images/user/user-02.jpg',
    description: '"Looks super clean in both light and dark mode — approved!"',
    meta: { user: 'Carlos Mendez', target: 'Interactive Map 2D' },
  },
  {
    id: 'a3',
    title: 'deployed release',
    date: '45 min ago',
    color: 'info',
    badge: 'Deploy',
    avatar: '/images/user/user-03.jpg',
    description: 'Production build v2.5.1 passed all checks in 42s.',
    meta: { user: 'Sofia Kim', target: 'staging-eu-west' },
  },
  {
    id: 'a4',
    title: 'flagged an issue in',
    date: '2 hours ago',
    color: 'warning',
    badge: 'Alert',
    avatar: '/images/user/user-04.jpg',
    description: 'Memory threshold reached 82% on worker-03; auto-scaled.',
    meta: { user: 'Marcus Vance', target: 'Queue Worker' },
  },
])

const sampleLiveEvents: Array<Omit<TimelineEvent, 'id' | 'date'>> = [
  {
    title: 'uploaded new floor plan to',
    color: 'primary',
    badge: 'Upload',
    avatar: '/images/user/user-05.jpg',
    description: 'warehouse-sector-b.json (142 objects synced)',
    meta: { user: 'Lucia Vega', target: 'Interactive Map 2D' },
  },
  {
    title: 'approved budget update for',
    color: 'success',
    badge: 'Approved',
    avatar: '/images/user/user-06.jpg',
    description: 'Q4 Frontend Infrastructure allocation increased by 15%.',
    meta: { user: 'Daniel Park', target: 'Engineering' },
  },
  {
    title: 'resolved alert in',
    color: 'info',
    badge: 'Resolved',
    avatar: '/images/user/user-07.jpg',
    description: 'All queue workers back to normal latency (< 120ms).',
    meta: { user: 'Elena Rostova', target: 'Monitoring' },
  },
]

let liveCounter = 0

const simulateLiveEvent = () => {
  const template = sampleLiveEvents[liveCounter % sampleLiveEvents.length]
  liveCounter++
  activityEvents.value = [
    {
      ...template,
      id: `live-${Date.now()}`,
      date: 'Just now',
    },
    ...activityEvents.value,
  ]
  toast.info(`New activity from ${template.meta?.user}`)
}

const handleOrderAction = (event: TimelineEvent) => {
  toast.info(`${event.meta?.actionLabel}: ${event.title}`)
}
</script>
