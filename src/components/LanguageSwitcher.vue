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
    class="rounded-md p-2.5 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
    @click="toggleLanguage"
  >
    <span class="sr-only">Switch language</span>
    <span class="text-sm font-medium">{{ languageStore.currentLanguage === 'en' ? 'FR' : 'EN' }}</span>
  </button>
</template> 
