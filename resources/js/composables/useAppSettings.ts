import { computed, reactive, ref } from 'vue'

export interface ActiveSession {
  id: string
  device: string
  location: string
  ip: string
  lastActive: string
  current: boolean
}

export interface AppSettings {
  general: {
    workspaceName: string
    domain: string
    supportEmail: string
    timezone: string
    language: string
    currency: string
    fiscalCloseDate: string
    brandColor: string
    description: string
  }
  appearance: {
    density: 'compact' | 'normal' | 'comfortable'
    sidebarExpandedByDefault: boolean
    showSidebarBadges: boolean
    reducedMotion: boolean
  }
  notifications: {
    emailOrders: boolean
    emailInventory: boolean
    emailSecurity: boolean
    pushAlerts: boolean
    weeklyDigest: boolean
    digestFrequency: string
    quietHoursStart: string
    quietHoursEnd: string
  }
  security: {
    twoFactorEnabled: boolean
    sessionTimeoutMinutes: number
    allowedIps: string[]
    requireStrongPasswords: boolean
  }
  integrations: {
    apiKey: string
    webhookUrl: string
    webhookEvents: string[]
    sandboxMode: boolean
  }
}

const STORAGE_KEY = 'tailadmin_app_settings_v1'

const createDefaultSettings = (): AppSettings => ({
  general: {
    workspaceName: 'TailAdmin Enterprise',
    domain: 'admin.tailadmin.local',
    supportEmail: 'soporte@tailadmin.local',
    timezone: 'America/Lima',
    language: 'es',
    currency: 'USD',
    fiscalCloseDate: '2026-12-31',
    brandColor: '#465FFF',
    description: 'Panel administrativo central de operaciones, inventario TI y analítica.',
  },
  appearance: {
    density: 'normal',
    sidebarExpandedByDefault: true,
    showSidebarBadges: true,
    reducedMotion: false,
  },
  notifications: {
    emailOrders: true,
    emailInventory: true,
    emailSecurity: true,
    pushAlerts: true,
    weeklyDigest: false,
    digestFrequency: 'weekly',
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
  },
  security: {
    twoFactorEnabled: false,
    sessionTimeoutMinutes: 60,
    allowedIps: ['192.168.1.0/24', '10.0.0.15'],
    requireStrongPasswords: true,
  },
  integrations: {
    apiKey: 'ta_live_9f8a7b6c5d4e3f2a1b0c',
    webhookUrl: 'https://api.tailadmin.local/webhooks/events',
    webhookEvents: ['order.created', 'inventory.low'],
    sandboxMode: false,
  },
})

const loadInitialSettings = (): AppSettings => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultSettings()
    const parsed = JSON.parse(raw) as Partial<AppSettings>
    const defaults = createDefaultSettings()
    return {
      general: { ...defaults.general, ...parsed.general },
      appearance: { ...defaults.appearance, ...parsed.appearance },
      notifications: { ...defaults.notifications, ...parsed.notifications },
      security: { ...defaults.security, ...parsed.security },
      integrations: { ...defaults.integrations, ...parsed.integrations },
    }
  } catch {
    return createDefaultSettings()
  }
}

export function useAppSettings() {
  const settings = reactive<AppSettings>(loadInitialSettings())
  const savedSnapshot = ref(JSON.stringify(settings))

  const sessions = ref<ActiveSession[]>([
    {
      id: 'sess-1',
      device: 'Chrome · Windows 11',
      location: 'Lima, PE',
      ip: '190.236.42.18',
      lastActive: 'Activa ahora',
      current: true,
    },
    {
      id: 'sess-2',
      device: 'Safari · macOS',
      location: 'Bogotá, CO',
      ip: '181.53.19.104',
      lastActive: 'Hace 2 horas',
      current: false,
    },
    {
      id: 'sess-3',
      device: 'Edge · Windows 11',
      location: 'Ciudad de México, MX',
      ip: '187.190.88.21',
      lastActive: 'Hace 1 día',
      current: false,
    },
  ])

  const isDirty = computed(() => JSON.stringify(settings) !== savedSnapshot.value)

  const saveSettings = () => {
    const serialized = JSON.stringify(settings)
    localStorage.setItem(STORAGE_KEY, serialized)
    savedSnapshot.value = serialized
  }

  const resetSettings = () => {
    const defaults = createDefaultSettings()
    Object.assign(settings.general, defaults.general)
    Object.assign(settings.appearance, defaults.appearance)
    Object.assign(settings.notifications, defaults.notifications)
    Object.assign(settings.security, defaults.security)
    Object.assign(settings.integrations, defaults.integrations)
    saveSettings()
  }

  const regenerateApiKey = () => {
    const chars = 'abcdef0123456789'
    let token = 'ta_live_'
    for (let i = 0; i < 20; i++) {
      token += chars[Math.floor(Math.random() * chars.length)]
    }
    settings.integrations.apiKey = token
  }

  const revokeSession = (id: string) => {
    sessions.value = sessions.value.filter((s) => s.id !== id || s.current)
  }

  const exportSettingsJson = () => {
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'tailadmin-configuration.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return {
    settings,
    sessions,
    isDirty,
    saveSettings,
    resetSettings,
    regenerateApiKey,
    revokeSession,
    exportSettingsJson,
  }
}
