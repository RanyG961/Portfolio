<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue'
import MainNavigation from './components/Navigation.vue'
import ExperienceTimeline from './components/Experience.vue'
import ProjectGrid from './components/Projects.vue'
import ContactForm from './components/Contact.vue'
import { useLanguageStore } from './stores/language'

const languageStore = useLanguageStore()

// CV URLs
const cvEnUrl = computed(() => `${import.meta.env.BASE_URL}CV_Rany_Ghazzawi_EN.pdf`)
const cvFrUrl = computed(() => `${import.meta.env.BASE_URL}CV_Rany_Ghazzawi_FR.pdf`)

// Scroll reveal functionality
const revealElements = ref<Element[]>([])

const handleScroll = () => {
  revealElements.value.forEach((el) => {
    const rect = el.getBoundingClientRect()
    const isVisible = rect.top <= window.innerHeight * 0.85
    if (isVisible) {
      el.classList.add('revealed')
    }
  })
}

onMounted(() => {
  languageStore.initializeLanguage()

  // Set up scroll reveal
  revealElements.value = Array.from(document.querySelectorAll('.reveal, .stagger-children'))
  window.addEventListener('scroll', handleScroll)
  handleScroll() // Initial check
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="relative min-h-screen noise-overlay" style="background: var(--bg-primary); color: var(--text-primary);">
    <!-- Aurora Background -->
    <div class="aurora-bg">
      <div class="aurora-orb aurora-orb-1"></div>
      <div class="aurora-orb aurora-orb-2"></div>
      <div class="aurora-orb aurora-orb-3"></div>
      <div class="aurora-orb aurora-orb-4"></div>
    </div>

    <MainNavigation />

    <main>
      <!-- Hero Section -->
      <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
        <!-- Floating geometric shapes -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
          <div class="absolute top-1/4 left-1/4 w-32 h-32 border border-gray-900/10 dark:border-white/10 rounded-full animate-float opacity-20"></div>
          <div class="absolute top-1/3 right-1/4 w-24 h-24 border border-aurora-purple/20 rotate-45 animate-float-slow opacity-30"></div>
          <div class="absolute bottom-1/4 left-1/3 w-16 h-16 border border-aurora-cyan/20 rounded-lg animate-float-slower opacity-25"></div>
        </div>

        <div class="container relative z-10 py-32">
          <div class="max-w-4xl mx-auto text-center">
            <!-- Greeting tag -->
            <div class="reveal inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass-card">
              <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span class="text-sm font-medium text-theme-secondary">{{ languageStore.currentLanguage === 'en' ? 'Available for opportunities' : 'Disponible pour des opportunités' }}</span>
            </div>

            <!-- Main title -->
            <h1 class="reveal mb-6">
              <span class="block text-theme-primary">{{ languageStore.currentLanguage === 'en' ? "Hi, I'm" : 'Bonjour, je suis' }}</span>
              <span class="block gradient-text glow-text">{{ languageStore.t.hero.title }}</span>
            </h1>

            <!-- Subtitle -->
            <p class="reveal text-xl sm:text-2xl text-theme-secondary max-w-2xl mx-auto mb-12 leading-relaxed">
              {{ languageStore.t.hero.subtitle }}
            </p>

            <!-- CTA Buttons -->
            <div class="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <a href="#contact" class="btn-primary group">
                <span>{{ languageStore.t.hero.getInTouch }}</span>
                <svg class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#projects" class="btn-secondary group">
                <span>{{ languageStore.t.hero.viewProjects }}</span>
                <svg class="w-5 h-5 transition-transform group-hover:translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>

            <!-- CV Download Links -->
            <div class="reveal flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                :href="cvEnUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="group inline-flex items-center gap-2 text-theme-muted hover:text-aurora-purple transition-all duration-300"
              >
                <svg class="w-5 h-5 transition-transform group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span class="text-sm font-medium">{{ languageStore.t.hero.downloadCV }}</span>
              </a>
              <a
                :href="cvFrUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="group inline-flex items-center gap-2 text-theme-muted hover:text-aurora-purple transition-all duration-300"
              >
                <svg class="w-5 h-5 transition-transform group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span class="text-sm font-medium">{{ languageStore.t.hero.downloadCVFR }}</span>
              </a>
            </div>
          </div>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-60">
          <span class="text-xs font-medium tracking-widest uppercase text-theme-muted">{{ languageStore.currentLanguage === 'en' ? 'Scroll' : 'Défiler' }}</span>
          <div class="scroll-indicator"></div>
        </div>
      </section>

      <!-- About Section -->
      <section id="about" class="section">
        <div class="container">
          <div class="max-w-3xl mx-auto text-center">
            <h2 class="section-title reveal mb-8">{{ languageStore.t.about.title }}</h2>
            <p class="reveal text-xl text-theme-secondary leading-relaxed mb-12">
              {{ languageStore.t.about.description }}
            </p>

            <!-- Social links -->
            <div class="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://github.com/RanyG961"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary group"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.91-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
                </svg>
                <span>{{ languageStore.t.about.githubProfile }}</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rany-ghazzawi/"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary group"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                <span>{{ languageStore.t.about.linkedinProfile }}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Experience Section -->
      <section id="experience" class="section">
        <div class="container">
          <div class="max-w-3xl mx-auto text-center mb-16">
            <h2 class="section-title reveal">{{ languageStore.t.experience.title }}</h2>
            <p class="reveal mt-6 text-xl text-theme-secondary">
              {{ languageStore.t.experience.subtitle }}
            </p>
          </div>
          <ExperienceTimeline />
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="section">
        <div class="container">
          <div class="max-w-3xl mx-auto text-center mb-16">
            <h2 class="section-title reveal">{{ languageStore.t.projects.title }}</h2>
            <p class="reveal mt-6 text-xl text-theme-secondary">
              {{ languageStore.t.projects.subtitle }}
            </p>
          </div>
          <ProjectGrid />
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="section">
        <div class="container">
          <ContactForm />
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="relative border-t" style="border-color: var(--glass-border);">
      <div class="container py-12">
        <div class="flex flex-col md:flex-row items-center justify-between gap-6">
          <!-- Logo -->
          <a href="#" class="text-2xl font-display font-bold gradient-text">RG</a>

          <!-- Social links -->
          <div class="flex items-center gap-6">
            <a
              href="https://github.com/RanyG961"
              target="_blank"
              rel="noopener noreferrer"
              class="text-theme-muted hover:text-aurora-purple transition-colors duration-300"
            >
              <span class="sr-only">GitHub</span>
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.91-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/rany-ghazzawi/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-theme-muted hover:text-aurora-purple transition-colors duration-300"
            >
              <span class="sr-only">LinkedIn</span>
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>

          <!-- Copyright -->
          <p class="text-sm text-theme-muted">
            &copy; {{ new Date().getFullYear() }} Rany Ghazzawi. {{ languageStore.t.footer.copyright }}
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Additional hero-specific styles */
</style>
