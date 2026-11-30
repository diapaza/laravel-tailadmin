<template>
  <aside
    :class="[
      'fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-sidebar-bg dark:bg-sidebar-bg-dark border-r border-sidebar-border text-sidebar-text h-screen transition-all duration-300 ease-in-out z-99999',
      {
        'lg:w-[290px]': isOpen,
        'lg:w-[90px]': !isExpanded && !isHovered,
        'translate-x-0 w-[290px]': isMobileOpen,
        '-translate-x-full': !isMobileOpen,
        'lg:translate-x-0': true,
      },
    ]"
    @mouseenter="!isExpanded && (isHovered = true)"
    @mouseleave="isHovered = false"
  >
    <div :class="['py-8 flex', !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start']">
      <router-link to="/">
        <img v-if="isOpen" src="/images/logo/logo-dark.svg" alt="Logo" width="150" height="40" />
        <img v-else src="/images/logo/logo-icon.svg" alt="Logo" width="32" height="32" />
      </router-link>
    </div>

    <div
      ref="scrollContainerRef"
      class="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar"
      @scroll="handleScroll"
    >
      <nav class="mb-6">
        <div class="flex flex-col gap-4">
          <div v-for="(menuGroup, groupIndex) in menuGroups" :key="groupIndex">
            <h2
              :class="[
                'mb-4 text-xs uppercase flex leading-[20px] text-sidebar-muted',
                !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start',
              ]"
            >
              <template v-if="isOpen">
                {{ menuGroup.title }}
              </template>
              <HorizontalDots v-else />
            </h2>

            <ul class="flex flex-col gap-4">
              <li v-for="(item, index) in menuGroup.items" :key="item.name">
                <!-- Parent Item with Submenu -->
                <button
                  v-if="item.subItems"
                  :class="[
                    'menu-item group w-full',
                    {
                      'menu-item-active': isSubmenuOpen(groupIndex, index),
                      'menu-item-inactive': !isSubmenuOpen(groupIndex, index),
                    },
                    !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start',
                  ]"
                  @click="toggleSubmenu(groupIndex, index)"
                >
                  <span
                    :class="[
                      'relative',
                      isSubmenuOpen(groupIndex, index)
                        ? 'menu-item-icon-active'
                        : 'menu-item-icon-inactive',
                    ]"
                  >
                    <component :is="item.icon" />
                    <span
                      v-if="!isOpen && getItemBadgeCount(item) > 0"
                      :class="[
                        'absolute -right-1 -top-1 h-2 w-2 rounded-full ring-2 ring-sidebar-bg dark:ring-sidebar-bg-dark',
                        collapsedDotClass(item.badgeColor),
                      ]"
                    />
                  </span>

                  <span v-if="isOpen" class="menu-item-text truncate">{{ item.name }}</span>

                  <span v-if="isOpen" class="ml-auto flex items-center gap-2">
                    <span
                      v-if="getItemBadgeCount(item) > 0"
                      :class="[
                        'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-medium tabular-nums',
                        sidebarBadgeClass(item.badgeColor),
                      ]"
                    >
                      {{ formatBadge(getItemBadgeCount(item)) }}
                    </span>
                    <ChevronDownIcon
                      :class="[
                        'h-5 w-5 transition-transform duration-200',
                        {
                          'rotate-180 text-white': isSubmenuOpen(groupIndex, index),
                        },
                      ]"
                    />
                  </span>
                </button>

                <!-- Direct Link Item -->
                <router-link
                  v-else-if="item.path"
                  :to="item.path"
                  :class="[
                    'menu-item group',
                    {
                      'menu-item-active': isActive(item.path),
                      'menu-item-inactive': !isActive(item.path),
                    },
                    !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start',
                  ]"
                >
                  <span
                    :class="[
                      'relative',
                      isActive(item.path) ? 'menu-item-icon-active' : 'menu-item-icon-inactive',
                    ]"
                  >
                    <component :is="item.icon" />
                    <span
                      v-if="!isOpen && getItemBadgeCount(item) > 0"
                      :class="[
                        'absolute -right-1 -top-1 h-2 w-2 rounded-full ring-2 ring-sidebar-bg dark:ring-sidebar-bg-dark',
                        collapsedDotClass(item.badgeColor),
                      ]"
                    />
                  </span>

                  <span v-if="isOpen" class="menu-item-text truncate">{{ item.name }}</span>

                  <span
                    v-if="isOpen && getItemBadgeCount(item) > 0"
                    :class="[
                      'ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-medium tabular-nums',
                      sidebarBadgeClass(item.badgeColor),
                    ]"
                  >
                    {{ formatBadge(getItemBadgeCount(item)) }}
                  </span>
                </router-link>

                <!-- Submenu List -->
                <transition
                  @enter="startTransition"
                  @after-enter="endTransition"
                  @before-leave="startTransition"
                  @after-leave="endTransition"
                >
                  <div v-show="isSubmenuOpen(groupIndex, index) && isOpen">
                    <ul class="mt-2 space-y-1 ml-9">
                      <li v-for="subItem in item.subItems" :key="subItem.name">
                        <router-link
                          :to="subItem.path"
                          :class="[
                            'menu-dropdown-item',
                            {
                              'menu-dropdown-item-active': isActive(subItem.path),
                              'menu-dropdown-item-inactive': !isActive(subItem.path),
                            },
                          ]"
                        >
                          <span class="truncate">{{ subItem.name }}</span>
                          <span class="ml-auto flex items-center gap-1.5">
                            <span
                              v-if="getSubItemBadgeCount(subItem) > 0"
                              :class="[
                                'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-medium tabular-nums',
                                sidebarBadgeClass(subItem.badgeColor),
                              ]"
                            >
                              {{ formatBadge(getSubItemBadgeCount(subItem)) }}
                            </span>
                            <span
                              v-if="subItem.new"
                              :class="[
                                'menu-dropdown-badge',
                                {
                                  'menu-dropdown-badge-active': isActive(subItem.path),
                                  'menu-dropdown-badge-inactive': !isActive(subItem.path),
                                },
                              ]"
                            >
                              new
                            </span>
                            <span
                              v-if="subItem.pro"
                              :class="[
                                'menu-dropdown-badge',
                                {
                                  'menu-dropdown-badge-active': isActive(subItem.path),
                                  'menu-dropdown-badge-inactive': !isActive(subItem.path),
                                },
                              ]"
                            >
                              pro
                            </span>
                          </span>
                        </router-link>
                      </li>
                    </ul>
                  </div>
                </transition>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDownIcon, HorizontalDots } from '@/icons'
import { useSidebar } from '@/composables/useSidebar'
import { useSidebarBadges } from '@/composables/useSidebarBadges'
import { menuGroups } from '@/constants/menu'
import type { MenuBadgeColor, MenuItem, MenuSubItem } from '@/types'

const route = useRoute()

const { isExpanded, isMobileOpen, isHovered, openSubmenu, sidebarScrollTop, setSidebarScrollTop } =
  useSidebar()
const { getBadge, formatBadge } = useSidebarBadges()

const scrollContainerRef = ref<HTMLElement | null>(null)

const handleScroll = () => {
  if (scrollContainerRef.value) {
    setSidebarScrollTop(scrollContainerRef.value.scrollTop)
  }
}

const scrollActiveItemIntoView = (behavior: ScrollBehavior = 'smooth') => {
  const container = scrollContainerRef.value
  if (!container) return

  const activeEl = container.querySelector<HTMLElement>(
    'a.menu-dropdown-item-active, a.menu-item-active',
  )
  if (!activeEl) return

  const containerRect = container.getBoundingClientRect()
  const activeRect = activeEl.getBoundingClientRect()
  const isVisible =
    activeRect.top >= containerRect.top + 12 && activeRect.bottom <= containerRect.bottom - 12

  if (!isVisible) {
    const offsetTop = activeRect.top - containerRect.top + container.scrollTop
    const targetTop = Math.max(
      0,
      offsetTop - container.clientHeight / 2 + activeEl.clientHeight / 2,
    )
    container.scrollTo({ top: targetTop, behavior })
    setSidebarScrollTop(targetTop)
  }
}

onMounted(async () => {
  if (scrollContainerRef.value && sidebarScrollTop.value > 0) {
    scrollContainerRef.value.scrollTop = sidebarScrollTop.value
  }
  await nextTick()
  scrollActiveItemIntoView('auto')
})

watch(
  () => route.path,
  async () => {
    await nextTick()
    scrollActiveItemIntoView('smooth')
  },
)

const isOpen = computed(() => isExpanded.value || isHovered.value || isMobileOpen.value)

const isActive = (path: string) => route.path === path

const getSubItemBadgeCount = (subItem: MenuSubItem): number => getBadge(subItem.path, subItem.badge)

const getItemBadgeCount = (item: MenuItem): number => {
  if (item.path) {
    return getBadge(item.path, item.badge)
  }
  if (item.badge !== undefined) {
    return getBadge(item.name, item.badge)
  }
  if (item.subItems) {
    return item.subItems.reduce((sum, sub) => sum + getSubItemBadgeCount(sub), 0)
  }
  return 0
}

const sidebarBadgeClass = (color?: MenuBadgeColor): string => {
  const map: Record<MenuBadgeColor, string> = {
    primary: 'bg-white/10 text-white/85 ring-1 ring-inset ring-white/15',
    info: 'bg-sky-400/15 text-sky-300 ring-1 ring-inset ring-sky-400/25',
    success: 'bg-emerald-400/15 text-emerald-300 ring-1 ring-inset ring-emerald-400/25',
    warning: 'bg-amber-400/15 text-amber-300 ring-1 ring-inset ring-amber-400/25',
    error: 'bg-rose-500/20 text-rose-300 ring-1 ring-inset ring-rose-400/30',
  }
  return map[color ?? 'primary']
}

const collapsedDotClass = (color?: MenuBadgeColor): string => {
  const map: Record<MenuBadgeColor, string> = {
    primary: 'bg-brand-400',
    success: 'bg-emerald-400',
    error: 'bg-rose-400',
    warning: 'bg-amber-400',
    info: 'bg-sky-400',
  }
  return map[color ?? 'primary']
}

const toggleSubmenu = (groupIndex: number, itemIndex: number) => {
  const key = `${groupIndex}-${itemIndex}`
  openSubmenu.value = openSubmenu.value === key ? null : key
}

const isAnySubmenuRouteActive = computed(() => {
  return menuGroups.some((group) =>
    group.items.some(
      (item) => item.subItems && item.subItems.some((subItem) => isActive(subItem.path)),
    ),
  )
})

const isSubmenuOpen = (groupIndex: number, itemIndex: number) => {
  const key = `${groupIndex}-${itemIndex}`
  return (
    openSubmenu.value === key ||
    (isAnySubmenuRouteActive.value &&
      menuGroups[groupIndex].items[itemIndex].subItems?.some((subItem) => isActive(subItem.path)))
  )
}

const startTransition = (el: Element) => {
  const htmlEl = el as HTMLElement
  htmlEl.style.height = 'auto'
  const height = htmlEl.scrollHeight
  htmlEl.style.height = '0px'
  void htmlEl.offsetHeight
  htmlEl.style.height = height + 'px'
}

const endTransition = (el: Element) => {
  ;(el as HTMLElement).style.height = ''
}
</script>
