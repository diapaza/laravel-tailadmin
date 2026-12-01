<template>
  <header
    class="sticky top-0 z-99999 flex h-16 w-full items-center border-b border-gray-200 bg-white shadow-theme-md dark:border-gray-800 dark:bg-gray-900 lg:h-[72px]"
  >
    <div class="flex w-full items-center justify-between gap-2 px-3 sm:px-4 lg:px-6">
      <!-- Left: Sidebar Toggle + Mobile Logo -->
      <div class="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Toggle sidebar"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-100 dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 lg:h-11 lg:w-11"
          :class="{
            'bg-gray-100 dark:bg-gray-800 lg:bg-transparent dark:lg:bg-transparent': isMobileOpen,
          }"
          @click="handleToggle"
        >
          <CloseIcon v-if="isMobileOpen" class="h-5 w-5 text-current" />
          <MenuIcon v-else class="h-5 w-5 text-current" />
        </button>

        <HeaderLogo />
      </div>

      <!-- Right: Single-Row Actions -->
      <div class="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
        <CommandPaletteTrigger />
        <ThemeToggler />
        <NotificationMenu />
        <UserMenu />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useSidebar } from '@/composables/useSidebar'
import { CloseIcon, MenuIcon } from '@/icons'
import CommandPaletteTrigger from '../shared/CommandPaletteTrigger.vue'
import ThemeToggler from '../shared/ThemeToggler.vue'
import HeaderLogo from './header/HeaderLogo.vue'
import NotificationMenu from './header/NotificationMenu.vue'
import UserMenu from './header/UserMenu.vue'

const { toggleSidebar, toggleMobileSidebar, isMobileOpen } = useSidebar()

const handleToggle = () => {
  if (window.innerWidth >= 1024) {
    toggleSidebar()
  } else {
    toggleMobileSidebar()
  }
}
</script>
