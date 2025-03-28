<script setup lang="ts">
import { ref } from 'vue'
import { Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue'
import DarkModeToggle from './DarkModeToggle.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'
import { useLanguageStore } from '../stores/language'
import { translations } from '../i18n/translations'

defineOptions({ name: 'MainNavigation' })

const languageStore = useLanguageStore()
const t = translations[languageStore.currentLanguage]

const navigation = [
  { name: t.navigation.about, href: '#about' },
  { name: t.navigation.experience, href: '#experience' },
  { name: t.navigation.projects, href: '#projects' },
  { name: t.navigation.contact, href: '#contact' },
]

const mobileMenuOpen = ref(false)
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
    <nav class="container flex items-center justify-between py-4" aria-label="Global">
      <div class="flex lg:flex-1">
        <a href="#" class="-m-1.5 p-1.5">
          <span class="text-xl font-bold text-gray-900 dark:text-white">RG</span>
        </a>
      </div>
      <div class="flex lg:hidden">
        <button
          type="button"
          class="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 dark:text-gray-200"
          @click="mobileMenuOpen = true"
        >
          <span class="sr-only">Open main menu</span>
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
      <div class="hidden lg:flex lg:gap-x-12">
        <a
          v-for="item in navigation"
          :key="item.name"
          :href="item.href"
          class="text-sm font-semibold leading-6 text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400"
        >
          {{ item.name }}
        </a>
      </div>
      <div class="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-4">
        <LanguageSwitcher />
        <DarkModeToggle />
      </div>
    </nav>
    <Dialog as="div" class="lg:hidden" @close="mobileMenuOpen = false" :open="mobileMenuOpen">
      <DialogOverlay class="fixed inset-0 z-50 bg-black/30" />
      <DialogPanel class="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white dark:bg-gray-900 px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 dark:ring-white/10">
        <div class="flex items-center justify-between">
          <a href="#" class="-m-1.5 p-1.5">
            <span class="text-xl font-bold text-gray-900 dark:text-white">RG</span>
          </a>
          <button
            type="button"
            class="-m-2.5 rounded-md p-2.5 text-gray-700 dark:text-gray-200"
            @click="mobileMenuOpen = false"
          >
            <span class="sr-only">Close menu</span>
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="mt-6 flow-root">
          <div class="-my-6 divide-y divide-gray-500/10 dark:divide-gray-400/10">
            <div class="space-y-2 py-6">
              <a
                v-for="item in navigation"
                :key="item.name"
                :href="item.href"
                class="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
                @click="mobileMenuOpen = false"
              >
                {{ item.name }}
              </a>
            </div>
            <div class="py-6 flex justify-center gap-4">
              <LanguageSwitcher />
              <DarkModeToggle />
            </div>
            <div class="py-6 flex justify-center">
              <a
                href="#contact"
                class="btn w-full sm:w-auto"
                @click="mobileMenuOpen = false"
              >
                {{ languageStore.t.navigation.getInTouch }}
              </a>
            </div>
          </div>
        </div>
      </DialogPanel>
    </Dialog>
  </header>
</template>
