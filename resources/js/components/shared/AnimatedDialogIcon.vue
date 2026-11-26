<template>
  <div class="adi" :class="[`adi--${type}`, colorClass]">
    <svg viewBox="0 0 52 52" fill="none" class="size-full" aria-hidden="true">
      <template v-if="type === 'success'">
        <circle class="adi-ring" cx="26" cy="26" r="24" />
        <path class="adi-check" d="M14 27l8 8 16-17" />
      </template>
      <template v-else-if="type === 'error'">
        <circle class="adi-ring" cx="26" cy="26" r="24" />
        <path class="adi-cross adi-cross-1" d="M17 17l18 18" />
        <path class="adi-cross adi-cross-2" d="M35 17L17 35" />
      </template>
      <template v-else>
        <circle class="adi-ring adi-ring-static" cx="26" cy="26" r="24" />
        <template v-if="type === 'warning'">
          <path class="adi-pop adi-bar" d="M26 13v16" />
          <circle class="adi-pop adi-dot" cx="26" cy="38" r="2.2" />
        </template>
        <template v-else-if="type === 'info'">
          <circle class="adi-pop adi-dot" cx="26" cy="14.5" r="2.2" />
          <path class="adi-pop adi-bar adi-bar-2" d="M26 23v16" />
        </template>
        <template v-else>
          <path class="adi-pop adi-bar adi-bar-2" d="M19.5 20a6.5 6.5 0 1113 0c0 4-6.5 5-6.5 10" />
          <circle class="adi-pop adi-dot adi-dot-2" cx="26" cy="38" r="2.2" />
        </template>
      </template>
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  type: string
}>()

const colorMap: Record<string, string> = {
  success: 'text-success-500',
  error: 'text-error-500',
  warning: 'text-warning-500',
  info: 'text-blue-light-500',
  question: 'text-brand-500',
}
const colorClass = computed(() => colorMap[props.type] ?? '')
</script>

<style scoped>
.adi {
  width: 4.5rem;
  height: 4.5rem;
  animation: adi-scale 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}
svg * {
  stroke: currentColor;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.adi-ring {
  stroke-dasharray: 151;
  stroke-dashoffset: 151;
  transform-origin: center;
  transform: rotate(-90deg);
  animation: adi-draw 0.6s ease-out forwards;
  opacity: 0.35;
}
.adi-ring-static {
  stroke-dashoffset: 0;
  animation: none;
}
.adi-check {
  stroke-dasharray: 40;
  stroke-dashoffset: 40;
  animation: adi-draw-short 0.35s 0.5s ease-out forwards;
}
.adi-cross {
  stroke-dasharray: 26;
  stroke-dashoffset: 26;
}
.adi-cross-1 {
  animation: adi-draw-short 0.25s 0.5s ease-out forwards;
}
.adi-cross-2 {
  animation: adi-draw-short 0.25s 0.7s ease-out forwards;
}
.adi-pop {
  fill: none;
  transform-origin: 26px 26px;
  opacity: 0;
  animation: adi-pop 0.5s 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}
.adi-dot {
  fill: currentColor;
}
.adi--warning .adi-pop {
  animation-name: adi-shake-in;
}
.adi-bar-2,
.adi-dot-2 {
  animation-delay: 0.4s;
}

@keyframes adi-scale {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes adi-draw {
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes adi-draw-short {
  to {
    stroke-dashoffset: 0;
  }
}
@keyframes adi-pop {
  from {
    transform: scale(0.3);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes adi-shake-in {
  0% {
    transform: translateY(-8px) rotate(-12deg);
    opacity: 0;
  }
  60% {
    transform: translateY(0) rotate(8deg);
    opacity: 1;
  }
  80% {
    transform: rotate(-4deg);
  }
  100% {
    transform: rotate(0);
    opacity: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .adi,
  .adi * {
    animation-duration: 0.01s !important;
    animation-delay: 0s !important;
  }
}
</style>
