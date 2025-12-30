<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue'
import DarkModeToggle from './DarkModeToggle.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { useLanguageStore } from '../stores/language'

defineOptions({ name: 'MainNavigation' })

const languageStore = useLanguageStore()

const navigation = computed(() => [
  { name: languageStore.t.navigation.about, href: '#about' },
  { name: languageStore.t.navigation.experience, href: '#experience' },
  { name: languageStore.t.navigation.projects, href: '#projects' },
  { name: languageStore.t.navigation.contact, href: '#contact' },
])

const mobileMenuOpen = ref(false)
const isScrolled = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-500"
    :class="[
      isScrolled
        ? 'py-3 backdrop-blur-xl border-b bg-white/80 dark:bg-void-950/80 border-gray-200/50 dark:border-white/5'
        : 'py-6 bg-transparent'
    ]"
  >
    <nav class="container flex items-center justify-between" aria-label="Global">
      <!-- Logo -->
      <div class="flex lg:flex-1">
        <a href="#" class="group -m-1.5 p-1.5 flex items-center gap-2">
          <span class="text-2xl font-display font-bold gradient-text transition-all duration-300 group-hover:scale-105">
            RG
          </span>
        </a>
      </div>

      <!-- Mobile menu button -->
      <div class="flex lg:hidden">
        <button
          type="button"
          class="relative p-3 rounded-xl glass-card transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/10"
          @click="mobileMenuOpen = true"
        >
          <span class="sr-only">Open main menu</span>
          <svg class="h-5 w-5 text-gray-700 dark:text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>

      <!-- Desktop navigation -->
      <div class="hidden lg:flex lg:gap-x-10">
        <a
          v-for="item in navigation"
          :key="item.name"
          :href="item.href"
          class="nav-link text-sm"
        >
          {{ item.name }}
        </a>
      </div>

      <!-- Desktop right section -->
      <div class="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-4">
        <LanguageSwitcher />
        <DarkModeToggle />
        <a
          href="#contact"
          class="btn-primary text-sm !px-6 !py-3"
        >
          <span>{{ languageStore.t.navigation.getInTouch }}</span>
        </a>
      </div>
    </nav>

    <!-- Mobile menu -->
    <Dialog as="div" class="lg:hidden" @close="mobileMenuOpen = false" :open="mobileMenuOpen">
      <DialogOverlay class="fixed inset-0 z-50 bg-gray-900/50 dark:bg-void-950/80 backdrop-blur-xl" />
      <DialogPanel class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white/95 dark:bg-void-900/95 backdrop-blur-2xl px-6 py-6 sm:max-w-sm border-l border-gray-200 dark:border-white/5">
        <!-- Mobile header -->
        <div class="flex items-center justify-between">
          <a href="#" class="-m-1.5 p-1.5">
            <span class="text-2xl font-display font-bold gradient-text">RG</span>
          </a>
          <button
            type="button"
            class="p-3 rounded-xl glass-card transition-all duration-300 hover:bg-gray-100 dark:hover:bg-white/10"
            @click="mobileMenuOpen = false"
          >
            <span class="sr-only">Close menu</span>
            <svg class="h-5 w-5 text-gray-700 dark:text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Mobile navigation links -->
        <div class="mt-10 flow-root">
          <div class="-my-6 divide-y divide-gray-200 dark:divide-white/5">
            <div class="space-y-1 py-6">
              <a
                v-for="(item, index) in navigation"
                :key="item.name"
                :href="item.href"
                class="group flex items-center gap-4 px-4 py-4 rounded-xl text-lg font-display font-medium text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5 transition-all duration-300"
                :style="{ animationDelay: `${index * 100}ms` }"
                @click="mobileMenuOpen = false"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-aurora-purple opacity-0 group-hover:opacity-100 transition-opacity"></span>
                {{ item.name }}
              </a>
            </div>

            <!-- Mobile toggles -->
            <div class="py-6 flex items-center justify-center gap-6">
              <LanguageSwitcher />
              <DarkModeToggle />
            </div>

            <!-- Mobile CTA -->
            <div class="py-6">
              <a
                href="#contact"
                class="btn-primary w-full justify-center"
                @click="mobileMenuOpen = false"
              >
                <span>{{ languageStore.t.navigation.getInTouch }}</span>
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Decorative gradient -->
        <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-aurora-purple/10 to-transparent pointer-events-none"></div>
      </DialogPanel>
    </Dialog>
  </header>
</template>
