import { reactive } from 'vue'

const badgeOverrides = reactive<Record<string, number>>({})

export function useSidebarBadges() {
  const getBadge = (key: string, fallback?: number): number => {
    const val = key in badgeOverrides ? badgeOverrides[key] : (fallback ?? 0)
    return Math.max(0, val)
  }

  const setBadge = (key: string, count: number) => {
    badgeOverrides[key] = Math.max(0, Math.floor(count))
  }

  const incrementBadge = (key: string, delta = 1, fallback = 0) => {
    const current = getBadge(key, fallback)
    badgeOverrides[key] = Math.max(0, current + delta)
  }

  const clearBadge = (key: string) => {
    badgeOverrides[key] = 0
  }

  const formatBadge = (count: number): string => (count > 99 ? '99+' : String(count))

  return {
    badgeOverrides,
    getBadge,
    setBadge,
    incrementBadge,
    clearBadge,
    formatBadge,
  }
}
