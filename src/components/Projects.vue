<script setup lang="ts">
import { useLanguageStore } from '../stores/language'

defineOptions({ name: 'ProjectGrid' })

const languageStore = useLanguageStore()
</script>

<template>
  <div class="mt-16">
    <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(project, index) in languageStore.t.projects.items"
        :key="index"
        class="group relative flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
      >
        <div class="flex flex-1 flex-col">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
            {{ project.title }}
          </h3>
          <p class="mt-2 flex-1 text-sm text-gray-600 dark:text-gray-300">
            {{ project.description }}
          </p>
        </div>
        <div v-if="project.link" class="mt-4">
          <a
            :href="project.link"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300"
          >
            {{ languageStore.t.projects.viewProject }}
            <svg class="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</template> 
