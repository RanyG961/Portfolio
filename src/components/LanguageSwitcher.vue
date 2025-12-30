<script setup lang="ts">
import { useLanguageStore } from '../stores/language'

defineOptions({ name: 'LanguageSwitcher' })

const languageStore = useLanguageStore()

const toggleLanguage = () => {
  languageStore.setLanguage(languageStore.currentLanguage === 'en' ? 'fr' : 'en')
}
</script>

<template>
  <button
    type="button"
    class="relative px-4 py-3 rounded-xl glass-card text-gray-500 dark:text-white/60 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-300 group overflow-hidden"
    @click="toggleLanguage"
  >
    <span class="sr-only">Switch language</span>

    <!-- Language indicator -->
    <span class="relative z-10 text-sm font-display font-semibold tracking-wide flex items-center gap-2">
      <!-- Flag emoji based on language -->
      <span class="text-base">{{ languageStore.currentLanguage === 'en' ? '🇫🇷' : '🇬🇧' }}</span>
      <span>{{ languageStore.currentLanguage === 'en' ? 'FR' : 'EN' }}</span>
    </span>

    <!-- Animated underline -->
    <div class="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-aurora-purple to-aurora-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

    <!-- Glow effect on hover -->
    <div class="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-aurora-blue/20 blur-md -z-10"></div>
  </button>
</template>
