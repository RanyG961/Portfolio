<script setup lang="ts">
defineOptions({
  name: 'ProjectGrid'
})

interface Project {
  name: string
  description: string
  link: string
}

const projects: Project[] = [
  {
    name: "F1 Prognosis Website",
    description: "Developed an interactive platform that enables users to predict outcomes for upcoming Formula 1 races, enhancing fan engagement and participation",
    link: "https://github.com/RanyG961/F1-website"
  },
  {
    name: "Advanced Online Word Processor",
    description: "Created a sophisticated web-based word processing application featuring real-time collaborative editing, providing users with an efficient and seamless document creation experience.",
    link: "https://github.com/RanyG961/HessCode"
  },
  {
    name: "Wintter Social Network (Web Application)",
    description: "Engineered a full-stack social networking site inspired by Twitter, offering functionalities such as posting, following, and real-time updates to foster user interaction.",
    link: "https://github.com/RanyG961/Wintter-Social-Network"
  },
  {
    name: "Wintter Social Network (Android Application)",
    description: "Developed a native Android application mirroring the Wintter social network's features, ensuring a consistent and user-friendly mobile experience.",
    link: "https://github.com/RanyG961/Wintter-Social-Network"
  },
  {
    name: "Tiep.io Real-Time Multiplayer 2D Web Game",
    description: "Designed and implemented a browser-based multiplayer game, Tiep.io, featuring real-time interactions and engaging 2D graphics, providing an entertaining online gaming experience.",
    link: ""
  }
]
</script>

<template>
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:max-w-4xl">
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div v-for="(project, index) in projects" :key="index" class="card group relative">
          <div class="flex h-full flex-col justify-between">
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                {{ project.name }}
              </h3>
              <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">
                {{ project.description }}
              </p>
            </div>
            <div class="mt-4">
              <a
                v-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-500"
              >
                View on GitHub
                <svg class="ml-1 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              <span v-else class="text-sm text-gray-500 dark:text-gray-400">Private Project</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template> 
