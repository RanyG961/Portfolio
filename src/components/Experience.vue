<script setup lang="ts">
defineOptions({
  name: 'ExperienceTimeline'
})

interface Experience {
  position: string
  company: string
  employment_period: string
  location: string
  industry: string
  key_responsibilities: string[]
  skills_acquired: string[]
}

const experiences: Experience[] = [
  {
    position: "Research and Development Engineer",
    company: "Worldline",
    employment_period: "September 2023 - Present",
    location: "Lyon, France",
    industry: "Technology",
    key_responsibilities: [
      "Full-stack development on a secure messaging project for banks",
      "Tasks include build, bug fixing, and feature implementation",
      "Monitoring production platforms, incident management",
      "Production deployment and OPS Service",
      "Agile methodologies, Jira ticketing"
    ],
    skills_acquired: [
      "Java / Spring Microservices architecture",
      "Ember.JS",
      "Docker",
      "Kafka",
      "CI/CD deployment"
    ]
  },
  {
    position: "Co-Operative Software Engineer",
    company: "Worldline",
    employment_period: "September 2022 - September 2023",
    location: "Lyon, France",
    industry: "Technology",
    key_responsibilities: [
      "Full-stack development on a secure messaging project for banks",
      "Tasks include build, bug fixing and feature implementation",
      "Agile methodologies, Jira ticketing system"
    ],
    skills_acquired: [
      "Java / Spring Microservices architecture",
      "Ember.JS",
      "CI/CD deployment",
      "Docker"
    ]
  },
  {
    position: "Internship Software Engineer",
    company: "Worldline",
    employment_period: "April 2022 - September 2022",
    location: "Lyon, France",
    industry: "Technology",
    key_responsibilities: [
      "Developed admin websites using Java Spring and EmberJS",
      "Built microservices and APIs for financial systems",
      "Implemented CI/CD pipelines and handled featured development"
    ],
    skills_acquired: [
      "Java / Spring Microservices architecture",
      "Ember.JS",
      "Git",
      "Docker"
    ]
  }
]
</script>

<template>
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:max-w-4xl">
      <div class="space-y-16">
        <div v-for="(experience, index) in experiences" :key="index" class="relative pl-8 sm:pl-32 py-6 sm:py-8">
          <div class="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600">
            <div class="h-2.5 w-2.5 rounded-full bg-white"></div>
          </div>
          <div class="absolute left-0 top-0 -ml-0.5 h-full w-0.5 bg-gray-200 dark:bg-gray-700"></div>
          <div class="relative">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">
                  {{ experience.position }}
                </h3>
                <p class="text-base text-gray-600 dark:text-gray-300">
                  {{ experience.company }}
                </p>
              </div>
              <div class="mt-2 sm:mt-0">
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ experience.employment_period }}
                </p>
                <p class="text-sm text-gray-500 dark:text-gray-400">
                  {{ experience.location }}
                </p>
              </div>
            </div>
            <div class="mt-4">
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">Key Responsibilities:</h4>
              <ul class="mt-2 list-disc list-inside text-sm text-gray-600 dark:text-gray-300">
                <li v-for="(responsibility, idx) in experience.key_responsibilities" :key="idx">
                  {{ responsibility }}
                </li>
              </ul>
            </div>
            <div class="mt-4">
              <h4 class="text-sm font-medium text-gray-900 dark:text-white">Skills Acquired:</h4>
              <div class="mt-2 flex flex-wrap gap-2">
                <span
                  v-for="(skill, idx) in experience.skills_acquired"
                  :key="idx"
                  class="inline-flex items-center rounded-full bg-primary-100 dark:bg-primary-900 px-2.5 py-0.5 text-xs font-medium text-primary-800 dark:text-primary-200"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template> 
