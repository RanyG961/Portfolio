import { defineStore } from 'pinia'
import { translations } from '../i18n/translations'

type Language = 'en' | 'fr'

export const useLanguageStore = defineStore('language', {
  state: () => ({
    currentLanguage: 'en' as Language
  }),
  
  getters: {
    t: (state) => translations[state.currentLanguage]
  },
  
  actions: {
    setLanguage(lang: Language) {
      this.currentLanguage = lang
      localStorage.setItem('language', lang)
      document.documentElement.lang = lang
    },
    
    initializeLanguage() {
      const savedLang = localStorage.getItem('language') as Language
      if (savedLang && (savedLang === 'en' || savedLang === 'fr')) {
        this.currentLanguage = savedLang
        document.documentElement.lang = savedLang
      }
    }
  }
}) 
