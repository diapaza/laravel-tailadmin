<template>
  <div class="space-y-6">
    <ComponentCard
      title="Contraseña y Autenticación"
      desc="Actualiza tus credenciales y refuerza el acceso con verificación en dos pasos."
    >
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
          Actualizar contraseña
        </BaseButton>
      </div>

      <div class="mt-5 border-t border-gray-100 pt-2 dark:border-gray-800">
        <SettingsRow
          title="Autenticación en dos pasos (2FA)"
          description="Solicita un código OTP de 6 dígitos al iniciar sesión."
        >
          <BaseSwitch v-model="security.twoFactorEnabled" color="success" size="sm" />
        </SettingsRow>

        <div
          v-if="security.twoFactorEnabled"
          class="my-3 rounded-xl border border-brand-200 bg-brand-50/40 p-4 dark:border-brand-500/30 dark:bg-brand-500/10"
        >
          <p class="mb-2 text-xs font-medium text-gray-700 dark:text-gray-300">
            Ingresa el código de tu app autenticadora para confirmar 2FA:
          </p>
          <BaseOtpInput v-model="otpCode" :length="6" />
        </div>

        <SettingsRow
          title="Exigir contraseñas robustas"
          description="Requiere mayúsculas, números y símbolos para todos los usuarios."
        >
          <BaseSwitch v-model="security.requireStrongPasswords" size="sm" />
        </SettingsRow>
      </div>
    </ComponentCard>

    <ComponentCard
      title="Políticas de Sesión y Red"
      desc="Controla la expiración por inactividad y direcciones IP permitidas."
    >
      <div class="space-y-5">
        <BaseSlider
          v-model="security.sessionTimeoutMinutes"
          label="Expiración de sesión por inactividad"
          :min="15"
          :max="240"
          :step="15"
          unit=" min"
        />

        <div>
          <BaseLabel label="Direcciones o rangos IP permitidos (Enter para agregar)" />
          <BaseTagInput
            v-model="security.allowedIps"
            placeholder="Ej. 192.168.10.0/24"
            :max-tags="8"
          />
        </div>
      </div>
    </ComponentCard>

    <ComponentCard title="Sesiones Activas" desc="Dispositivos con sesión abierta actualmente.">
      <div class="mb-3 flex justify-end">
        <BaseButton size="sm" variant="outline" @click="exportSessionsCsv">
          Exportar CSV
        </BaseButton>
      </div>

      <div
        class="divide-y divide-gray-100 rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800"
      >
        <div
          v-for="session in sessions"
          :key="session.id"
          class="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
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

          <BaseButton
            v-if="!session.current"
            size="sm"
            variant="outline"
            @click="emit('revoke-session', session.id)"
          >
            Cerrar sesión
          </BaseButton>
        </div>
      </div>
    </ComponentCard>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import BaseBadge from '@/components/base/BaseBadge.vue'
import BaseButton from '@/components/base/BaseButton.vue'
import BaseLabel from '@/components/base/BaseLabel.vue'
import BaseOtpInput from '@/components/base/BaseOtpInput.vue'
import BasePasswordInput from '@/components/base/BasePasswordInput.vue'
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
