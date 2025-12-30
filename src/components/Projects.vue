<script setup lang="ts">
import { useLanguageStore } from '../stores/language'
import { onMounted, onUnmounted, ref } from 'vue'

defineOptions({ name: 'ProjectGrid' })

const languageStore = useLanguageStore()
const projectCards = ref<HTMLElement[]>([])

const handleScroll = () => {
  projectCards.value.forEach((card, index) => {
    const rect = card.getBoundingClientRect()
    const isVisible = rect.top <= window.innerHeight * 0.85

    if (isVisible) {
      card.classList.add('revealed')
      card.style.transitionDelay = `${index * 100}ms`
    }
  })
}

onMounted(() => {
  projectCards.value = Array.from(document.querySelectorAll('.project-card'))
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Random gradient backgrounds for each project
const gradients = [
  'from-aurora-purple/20 to-aurora-blue/20',
  'from-aurora-blue/20 to-aurora-cyan/20',
  'from-aurora-cyan/20 to-aurora-pink/20',
  'from-aurora-pink/20 to-aurora-purple/20',
  'from-aurora-violet/20 to-aurora-blue/20',
]
</script>

<template>
  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    <div
      v-for="(project, index) in languageStore.t.projects.items"
      :key="index"
      class="project-card reveal group perspective-1000"
    >
      <div class="relative glass-card p-6 sm:p-8 h-full flex flex-col preserve-3d transition-transform duration-500 group-hover:rotate-y-2 group-hover:-rotate-x-2">
        <!-- Gradient background -->
        <div
          class="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br"
          :class="gradients[index % gradients.length]"
        ></div>

        <!-- Glow effect on hover -->
        <div class="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-aurora-purple via-aurora-blue to-aurora-cyan blur-sm -z-10"></div>

        <!-- Content -->
        <div class="relative z-10 flex flex-col h-full">
          <!-- Project icon/number -->
          <div class="mb-6 flex items-center justify-between">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-aurora-purple/30 to-aurora-blue/30 flex items-center justify-center border border-gray-200 dark:border-white/10">
              <span class="text-lg font-display font-bold text-theme-secondary">{{ String(index + 1).padStart(2, '0') }}</span>
            </div>
            <div v-if="project.link" class="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
              <svg class="w-6 h-6 text-aurora-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </div>

          <!-- Title -->
          <h3 class="text-xl font-display font-bold text-theme-primary mb-3 group-hover:gradient-text transition-all duration-300">
            {{ project.title }}
          </h3>

          <!-- Description -->
          <p class="text-theme-secondary text-sm leading-relaxed flex-1 mb-6">
            {{ project.description }}
          </p>

          <!-- Link -->
          <div v-if="project.link" class="mt-auto">
            <a
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-sm font-medium text-aurora-purple hover:text-aurora-cyan transition-colors duration-300 group/link"
            >
              <span>{{ languageStore.t.projects.viewProject }}</span>
              <svg class="w-4 h-4 transition-transform group-hover/link:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
          <div v-else class="mt-auto">
            <span class="text-sm text-theme-muted italic">{{ languageStore.currentLanguage === 'en' ? 'Coming soon' : 'Bientôt disponible' }}</span>
          </div>
        </div>

        <!-- Animated border gradient -->
        <div class="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
            <div class="absolute inset-[-2px] bg-gradient-to-r from-aurora-purple via-aurora-blue to-aurora-cyan animate-spin-slow blur-sm"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.project-card {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-card.revealed {
  opacity: 1;
  transform: translateY(0);
}

.group:hover .preserve-3d {
  transform: perspective(1000px) rotateY(2deg) rotateX(-2deg);
}

.rotate-y-2 {
  --tw-rotate-y: 2deg;
}

.-rotate-x-2 {
  --tw-rotate-x: -2deg;
}
</style>
