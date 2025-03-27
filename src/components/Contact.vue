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

const form = ref({
  name: '',
  email: '',
  message: ''
})

const handleSubmit = () => {
  // Here you would typically handle the form submission
  console.log('Form submitted:', form.value)
  // Reset form
  form.value = {
    name: '',
    email: '',
    message: ''
  }
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-6 lg:px-8">
    <div class="mx-auto max-w-2xl lg:max-w-4xl">
      <div class="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
        <div>
          <h2 class="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            {{languageStore.t.getInTouch.title}}
          </h2>
          <p class="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            {{languageStore.t.getInTouch.subtitle}}
          </p>
          <dl class="mt-10 space-y-4 text-base leading-7 text-gray-600 dark:text-gray-300">
            <div class="flex gap-x-4">
              <dt class="flex-none">
                <span class="sr-only">Email</span>
                <svg class="h-7 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </dt>
              <dd>
                <a class="hover:text-primary-600" href="mailto:ranyg@outlook.com">ranyg@outlook.com</a>
              </dd>
            </div>
          </dl>
        </div>
        <form @submit.prevent="handleSubmit" class="card">
          <div class="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            <div class="sm:col-span-2">
              <label for="name" class="block text-sm font-semibold leading-6 text-gray-900 dark:text-white">Name</label>
              <div class="mt-2.5">
                <input
                  type="text"
                  name="name"
                  id="name"
                  v-model="form.name"
                  required
                  class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 dark:bg-gray-800 sm:text-sm sm:leading-6"
                />
              </div>
            </div>
            <div class="sm:col-span-2">
              <label for="email" class="block text-sm font-semibold leading-6 text-gray-900 dark:text-white">Email</label>
              <div class="mt-2.5">
                <input
                  type="email"
                  name="email"
                  id="email"
                  v-model="form.email"
                  required
                  class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 dark:bg-gray-800 sm:text-sm sm:leading-6"
                />
              </div>
            </div>
            <div class="sm:col-span-2">
              <label for="message" class="block text-sm font-semibold leading-6 text-gray-900 dark:text-white">Message</label>
              <div class="mt-2.5">
                <textarea
                  name="message"
                  id="message"
                  v-model="form.message"
                  rows="4"
                  required
                  class="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 dark:text-white shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 dark:bg-gray-800 sm:text-sm sm:leading-6"
                ></textarea>
              </div>
            </div>
            <div class="sm:col-span-2">
              <button
                type="submit"
                class="btn w-full"
              >
                Send message
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template> 
