<template>
  <div class="space-y-6">
    <!-- Security Posture Banner -->
    <div
      class="flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-theme-sm sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-white/[0.03]"
    >
      <div class="flex items-center gap-3.5">
        <div
          :class="[
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl',
            securityScore >= 75
              ? 'bg-success-50 text-success-600 dark:bg-success-500/15 dark:text-success-400'
              : 'bg-warning-50 text-warning-600 dark:bg-warning-500/15 dark:text-warning-400',
          ]"
        >
          <ShieldCheck class="h-5 w-5" />
        </div>
        <div>
          <div class="flex items-center gap-2">
            <p class="text-sm font-semibold text-gray-800 dark:text-white/90">
              Nivel de protección: {{ securityScore }}%
            </p>
            <BaseBadge
              :color="securityScore >= 75 ? 'success' : 'warning'"
              variant="light"
              size="sm"
            >
              {{ securityScore >= 75 ? 'Óptimo' : 'Mejorable' }}
            </BaseBadge>
          </div>
          <p class="text-xs text-gray-500 dark:text-gray-400">
            {{ security.twoFactorEnabled ? '2FA activo' : 'Activa 2FA para alcanzar 100%' }}
          </p>
        </div>
      </div>

      <div class="w-full sm:w-44">
        <BaseProgressBar
          :value="securityScore"
          :color="securityScore >= 75 ? 'success' : 'warning'"
          size="sm"
        />
      </div>
    </div>

    <ComponentCard title="Contraseña y Acceso">
      <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <BaseLabel label="Contraseña actual" />
          <BasePasswordInput v-model="currentPassword" placeholder="••••••••" />
        </div>
        <div>
          <BaseLabel label="Nueva contraseña" />
          <BasePasswordInput v-model="newPassword" placeholder="Mínimo 8 caracteres" />
        </div>
      </div>

      <div class="mt-4 flex justify-end">
        <BaseButton
          size="sm"
          variant="outline"
          :disabled="!currentPassword || newPassword.length < 8"
          @click="updatePassword"
        >
          <KeyRound class="h-3.5 w-3.5" />
          Actualizar contraseña
        </BaseButton>
      </div>

      <div class="mt-5 border-t border-gray-100 pt-2 dark:border-gray-800">
        <SettingsRow
          title="Autenticación en dos pasos (2FA)"
          description="Código OTP de 6 dígitos al iniciar sesión."
          :icon="Smartphone"
          icon-tone="success"
        >
          <BaseSwitch v-model="security.twoFactorEnabled" color="success" size="sm" />
        </SettingsRow>

        <div
          v-if="security.twoFactorEnabled"
          class="my-3 rounded-xl border border-brand-200 bg-brand-50/40 p-4 dark:border-brand-500/30 dark:bg-brand-500/10"
        >
          <p class="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
            Código de verificación 2FA:
          </p>
          <BaseOtpInput v-model="otpCode" :length="6" />
        </div>

        <SettingsRow
          title="Contraseñas robustas"
          description="Exige mayúsculas, números y símbolos."
          :icon="Lock"
          icon-tone="brand"
        >
          <BaseSwitch v-model="security.requireStrongPasswords" size="sm" />
        </SettingsRow>
      </div>
    </ComponentCard>

    <ComponentCard title="Sesión y Red">
      <div class="space-y-5">
        <div class="flex items-start gap-3">
          <div
            class="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
          >
            <Clock class="h-4 w-4" />
          </div>
          <div class="min-w-0 flex-1">
            <BaseSlider
              v-model="security.sessionTimeoutMinutes"
              label="Expiración por inactividad"
              :min="15"
              :max="240"
              :step="15"
              unit=" min"
            />
          </div>
        </div>

        <div class="flex items-start gap-3 border-t border-gray-100 pt-5 dark:border-gray-800">
          <div
            class="mt-6 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400"
          >
            <Globe class="h-4 w-4" />
          </div>
          <div class="min-w-0 flex-1">
            <BaseLabel label="Lista blanca de IPs (Enter para agregar)" />
            <BaseTagInput
              v-model="security.allowedIps"
              placeholder="Ej. 192.168.10.0/24"
              :max-tags="8"
            />
          </div>
        </div>
      </div>
    </ComponentCard>

    <ComponentCard title="Sesiones Activas">
      <template #header>
        <BaseButton size="sm" variant="outline" @click="exportSessionsCsv">
          <Download class="h-3.5 w-3.5" />
          CSV
        </BaseButton>
      </template>

      <div
        class="divide-y divide-gray-100 rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800"
      >
        <div
          v-for="session in sessions"
          :key="session.id"
          class="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div class="flex items-center gap-3">
            <div
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
            >
              <Laptop v-if="session.device.includes('macOS')" class="h-4 w-4" />
              <Monitor v-else class="h-4 w-4" />
            </div>
            <div>
              <div class="flex items-center gap-2">
                <p class="text-sm font-medium text-gray-800 dark:text-white/90">
                  {{ session.device }}
                </p>
                <BaseBadge v-if="session.current" color="success" variant="light" size="sm">
                  Actual
                </BaseBadge>
              </div>
              <p class="text-xs text-gray-500 dark:text-gray-400">
                {{ session.location }} · {{ session.ip }} · {{ session.lastActive }}
              </p>
            </div>
          </div>

          <BaseButton
            v-if="!session.current"
            size="sm"
            variant="outline"
            @click="emit('revoke-session', session.id)"
          >
            <LogOut class="h-3.5 w-3.5" />
            Cerrar
          </BaseButton>
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Clock,
  Download,
  Globe,
  KeyRound,
  Laptop,
  Lock,
  LogOut,
  Monitor,
  ShieldCheck,
  Smartphone,
} from '@lucide/vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseOtpInput from '@/components/base/BaseOtpInput.vue'
import BasePasswordInput from '@/components/base/BasePasswordInput.vue'
import BaseProgressBar from '@/components/base/BaseProgressBar.vue'
import BaseSlider from '@/components/base/BaseSlider.vue'
import BaseSwitch from '@/components/base/BaseSwitch.vue'
import BaseTagInput from '@/components/base/BaseTagInput.vue'
import ComponentCard from '@/components/shared/ComponentCard.vue'
import SettingsRow from '@/components/shared/SettingsRow.vue'
import type { ActiveSession, AppSettings } from '@/composables/useAppSettings'
import { useTableExport } from '@/composables/useTableExport'
import { useUIStore } from '@/stores/ui.store'

const security = defineModel<AppSettings['security']>({ required: true })

const props = defineProps<{
  sessions: ActiveSession[]
}>()

const emit = defineEmits<{
  (e: 'revoke-session', id: string): void
}>()

const uiStore = useUIStore()
const { exportToCsv } = useTableExport()

const currentPassword = ref('')
const newPassword = ref('')
const otpCode = ref('')

const securityScore = computed(() => {
  let score = 25
  if (security.value.twoFactorEnabled) score += 35
  if (security.value.requireStrongPasswords) score += 20
  if (security.value.allowedIps.length > 0) score += 20
  return score
})

const updatePassword = () => {
  currentPassword.value = ''
  newPassword.value = ''
  uiStore.addNotification({
    type: 'success',
    message: 'Contraseña actualizada correctamente.',
  })
}

const exportSessionsCsv = () => {
  exportToCsv(
    props.sessions.map((s) => ({
      device: s.device,
      location: s.location,
      ip: s.ip,
      lastActive: s.lastActive,
      estado: s.current ? 'Actual' : 'Activa',
    })),
    [
      { key: 'device', label: 'Dispositivo' },
      { key: 'location', label: 'Ubicación' },
      { key: 'ip', label: 'IP' },
      { key: 'lastActive', label: 'Última actividad' },
      { key: 'estado', label: 'Estado' },
    ],
    'sesiones-activas.csv',
  )
}
</script>
