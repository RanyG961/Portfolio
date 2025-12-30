<script setup lang="ts">
import { useLanguageStore } from '../stores/language'
import { onMounted, onUnmounted, ref } from 'vue'

defineOptions({ name: 'ExperienceTimeline' })

const languageStore = useLanguageStore()
const timelineItems = ref<HTMLElement[]>([])

const handleScroll = () => {
  timelineItems.value.forEach((item, index) => {
    const rect = item.getBoundingClientRect()
    const isVisible = rect.top <= window.innerHeight * 0.8

    if (isVisible) {
      item.classList.add('revealed')
      // Add staggered delay based on index
      item.style.transitionDelay = `${index * 150}ms`
    }
  })
}

onMounted(() => {
  timelineItems.value = Array.from(document.querySelectorAll('.timeline-item'))
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="relative max-w-4xl mx-auto">
    <!-- Timeline line -->
    <div class="timeline-line"></div>

    <!-- Experience items -->
    <div class="space-y-12">
      <div
        v-for="(position, index) in languageStore.t.experience.positions"
        :key="index"
        class="timeline-item reveal relative flex gap-6"
      >
        <!-- Timeline dot -->
        <div class="timeline-dot" :class="{ 'active': index === 0 }">
          <div class="absolute inset-0 rounded-full animate-ping bg-aurora-purple/30" v-if="index === 0"></div>
        </div>

        <!-- Content card -->
        <div class="flex-1 glass-card p-6 sm:p-8 group">
          <!-- Header -->
          <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h3 class="text-xl sm:text-2xl font-display font-bold text-theme-primary group-hover:gradient-text transition-all duration-300">
                {{ position.title }}
              </h3>
              <p class="mt-1 text-lg text-aurora-purple font-medium">
                {{ position.company }}
              </p>
            </div>
            <div class="flex flex-col items-start sm:items-end gap-1 text-sm text-theme-muted">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{{ position.period }}</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{{ position.location }}</span>
              </div>
            </div>
          </div>

          <!-- Description -->
          <p class="text-theme-secondary leading-relaxed mb-6">
            {{ position.description }}
          </p>

          <!-- Skills -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(skill, skillIndex) in position.skills"
              :key="skillIndex"
              class="skill-tag"
            >
              {{ skill }}
            </span>
          </div>

          <!-- Decorative corner accent -->
          <div class="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div class="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-aurora-purple/20 to-transparent rotate-45"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline-item {
  opacity: 0;
  transform: translateX(-20px);
  transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}

.timeline-item.revealed {
  opacity: 1;
  transform: translateX(0);
}
</style>
