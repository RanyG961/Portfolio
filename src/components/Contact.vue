<script setup lang="ts">
import { useLanguageStore } from '../stores/language'
import { ref, onMounted } from 'vue'

defineOptions({
  name: 'ContactForm'
})

const languageStore = useLanguageStore()

onMounted(() => {
  languageStore.initializeLanguage()
})

// Form data
const form = ref({
  name: '',
  email: '',
  message: ''
})

// Handle form submission
const handleSubmit = () => {
  console.log('Form submitted:', form.value)
  form.value = { name: '', email: '', message: '' }
}

// JavaScript Obfuscation for Email
const emailUser = 'ranyg'
const emailDomain = 'outlook.com'
const email = `${emailUser}@${emailDomain}`

onMounted(() => {
  const emailLink = document.getElementById('email-link')
  if (emailLink) {
    emailLink.innerHTML = email
    emailLink.setAttribute('href', `mailto:${email}`)
  }
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-6 lg:px-8 py-12">
    <div class="mx-auto max-w-2xl lg:max-w-5xl">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div class="flex flex-col justify-center lg:pr-12">
          <div class="space-y-8">
            <h2 class="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              {{ languageStore.t.getInTouch.title }}
            </h2>
            <p class="text-lg leading-8 text-gray-600 dark:text-gray-300">
              {{ languageStore.t.getInTouch.subtitle }}
            </p>
            
            <!-- Add margin-top to create more space -->
            <dl class="space-y-6 text-base leading-7 text-gray-600 dark:text-gray-300 mt-12">
              <div class="flex gap-x-4 items-center">
                <dt class="flex-none">
                  <span class="sr-only">{{ languageStore.t.contact.form.email }}</span>
                  <svg class="h-7 w-6 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </dt>
                <dd>
                  <a id="email-link" class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 font-medium"></a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Adjust vertical alignment and add margin-top on mobile -->
        <div class="mt-8 lg:mt-0">
          <form @submit.prevent="handleSubmit" class="card p-8 shadow-lg">
            <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label for="name" class="block text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                  {{ languageStore.t.contact.form.name }}
                </label>
                <div class="mt-2.5">
                  <input
                    type="text"
                    name="name"
                    id="name"
                    v-model="form.name"
                    required
                    class="block w-full rounded-md border-0 px-3.5 py-2.5 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 dark:bg-gray-800 sm:text-sm sm:leading-6 transition-colors duration-200"
                  />
                </div>
              </div>

              <div class="sm:col-span-2">
                <label for="email" class="block text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                  {{ languageStore.t.contact.form.email }}
                </label>
                <div class="mt-2.5">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    v-model="form.email"
                    required
                    class="block w-full rounded-md border-0 px-3.5 py-2.5 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 dark:bg-gray-800 sm:text-sm sm:leading-6 transition-colors duration-200"
                  />
                </div>
              </div>

              <div class="sm:col-span-2">
                <label for="message" class="block text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                  {{ languageStore.t.contact.form.message }}
                </label>
                <div class="mt-2.5">
                  <textarea
                    name="message"
                    id="message"
                    v-model="form.message"
                    rows="4"
                    required
                    class="block w-full rounded-md border-0 px-3.5 py-2.5 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 dark:bg-gray-800 sm:text-sm sm:leading-6 transition-colors duration-200 resize-none"
                  ></textarea>
                </div>
              </div>

              <div class="sm:col-span-2 mt-4">
                <button type="submit" class="btn w-full sm:w-auto">
                  {{ languageStore.t.contact.form.send }}
                  <svg class="ml-2 -mr-1 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
