<script setup lang="ts">
import { useLanguageStore } from '../stores/language'
import { onMounted, ref } from 'vue'

defineOptions({ name: 'ExperienceTimeline' })

const languageStore = useLanguageStore()
const timelineDots = ref<HTMLElement[]>([])

const handleScroll = () => {
  timelineDots.value.forEach((dot) => {
    const rect = dot.getBoundingClientRect()
    const isVisible = rect.top <= window.innerHeight * 0.8 && rect.bottom >= 0
    
    if (isVisible) {
      dot.classList.add('animate-fill')
    } else {
      dot.classList.remove('animate-fill')
    }
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll() // Initial check
})
</script>

<template>
  <div class="mt-16">
    <div class="relative">
      <!-- Timeline line -->
      <div class="absolute left-4 top-0 h-full w-0.5 bg-gray-200 dark:bg-gray-700"></div>

      <!-- Experience items -->
      <div class="space-y-12">
        <div v-for="(position, index) in languageStore.t.experience.positions" :key="index" class="relative">
          <!-- Timeline dot -->
          <div class="absolute left-0 -translate-x-[1.625rem]">
            <div
              ref="timelineDots"
              class="h-8 w-8 rounded-full border-4 border-primary-600 dark:border-primary-500 bg-transparent transition-all duration-500"
            ></div>
          </div>

          <!-- Content -->
          <div class="ml-12">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ position.title }}
                </h3>
                <p class="text-base text-gray-600 dark:text-gray-300">
                  {{ position.company }}
                </p>
              </div>
              <div class="mt-2 sm:mt-0">
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ position.period }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ position.location }}
                </p>
              </div>
            </div>

            <p class="mt-4 text-gray-600 dark:text-gray-300">
              {{ position.description }}
            </p>

            <!-- Skills -->
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="(skill, skillIndex) in position.skills"
                :key="skillIndex"
                class="inline-flex items-center rounded-full bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-800 dark:bg-primary-900 dark:text-primary-200"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.animate-fill {
  background-color: rgb(var(--color-primary-600));
  border-color: rgb(var(--color-primary-600));
}

.dark .animate-fill {
  background-color: rgb(var(--color-primary-500));
  border-color: rgb(var(--color-primary-500));
}
</style> 
