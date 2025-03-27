<script setup lang="ts">
import Navigation from './components/Navigation.vue'
import Experience from './components/Experience.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <Navigation />
    
    <main>
      <!-- Hero Section -->
      <section class="relative isolate overflow-hidden bg-white dark:bg-gray-900 pt-14">
        <div class="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
          <div class="mx-auto max-w-2xl flex-shrink-0 lg:mx-0 lg:max-w-xl lg:pt-8">
            <h1 class="mt-10 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
              Rany Ghazzawi
            </h1>
            <p class="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              Research and Development Engineer at Worldline, specializing in full-stack development and microservices architecture.
            </p>
            <div class="mt-10 flex items-center gap-x-6">
              <a href="#contact" class="btn">
                Get in touch
              </a>
              <a href="#projects" class="btn-secondary">
                View Projects
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- About Section -->
      <section id="about" class="py-24 sm:py-32">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="mx-auto max-w-2xl lg:text-center">
            <h2 class="section-title">About Me</h2>
            <p class="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              I'm a passionate software engineer with expertise in full-stack development, microservices architecture, and modern web technologies. Currently based in Saint-Étienne, France, I work at Worldline where I develop secure messaging solutions for banks.
            </p>
            <div class="mt-8 flex items-center justify-center gap-x-6">
              <a href="https://github.com/RanyG961" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                GitHub Profile
              </a>
              <a href="https://www.linkedin.com/in/rany-ghazzawi/" target="_blank" rel="noopener noreferrer" class="btn-secondary">
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Experience Section -->
      <section id="experience" class="py-24 sm:py-32 bg-white dark:bg-gray-800">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="mx-auto max-w-2xl lg:text-center">
            <h2 class="section-title">Experience</h2>
            <p class="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              My professional journey in software development.
            </p>
          </div>
          <Experience />
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="py-24 sm:py-32">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="mx-auto max-w-2xl lg:text-center">
            <h2 class="section-title">Projects</h2>
            <p class="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              A collection of my personal and professional projects.
            </p>
          </div>
          <Projects />
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="py-24 sm:py-32 bg-white dark:bg-gray-800">
        <div class="mx-auto max-w-7xl px-6 lg:px-8">
          <div class="mx-auto max-w-2xl lg:text-center">
            <h2 class="section-title">Get in Touch</h2>
            <p class="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
          </div>
          <Contact />
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-white dark:bg-gray-900">
      <div class="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div class="flex justify-center space-x-6 md:order-2">
          <a href="https://github.com/RanyG961" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-gray-500">
            <span class="sr-only">GitHub</span>
            <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.91-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/rany-ghazzawi/" target="_blank" rel="noopener noreferrer" class="text-gray-400 hover:text-gray-500">
            <span class="sr-only">LinkedIn</span>
            <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
          </a>
        </div>
        <div class="mt-8 md:order-1 md:mt-0">
          <p class="text-center text-xs leading-5 text-gray-500">
            &copy; {{ new Date().getFullYear() }} Rany Ghazzawi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
