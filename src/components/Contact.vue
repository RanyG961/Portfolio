<script setup lang="ts">
import { useLanguageStore } from '../stores/language'
import { ref, onMounted } from 'vue'

defineOptions({
  name: 'ContactForm'
})

const languageStore = useLanguageStore()

// Form data
const form = ref({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

// Handle form submission
const handleSubmit = async () => {
  isSubmitting.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))
  console.log('Form submitted:', form.value)
  isSubmitting.value = false
  isSubmitted.value = true
  form.value = { name: '', email: '', message: '' }

  // Reset success message after 5 seconds
  setTimeout(() => {
    isSubmitted.value = false
  }, 5000)
}

// JavaScript Obfuscation for Email
const emailUser = 'ranyg'
const emailDomain = 'outlook.com'
const email = `${emailUser}@${emailDomain}`

onMounted(() => {
  languageStore.initializeLanguage()
  const emailLink = document.getElementById('email-link')
  if (emailLink) {
    emailLink.innerHTML = email
    emailLink.setAttribute('href', `mailto:${email}`)
  }
})
</script>

<template>
  <div class="max-w-5xl mx-auto">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
      <!-- Left side - Info -->
      <div class="flex flex-col justify-center reveal">
        <h2 class="section-title mb-6">{{ languageStore.t.getInTouch.title }}</h2>
        <p class="text-xl text-theme-secondary leading-relaxed mb-10">
          {{ languageStore.t.getInTouch.subtitle }}
        </p>

        <!-- Contact info -->
        <div class="space-y-6">
          <!-- Email -->
          <div class="flex items-center gap-4 group">
            <div class="w-14 h-14 rounded-xl glass-card flex items-center justify-center group-hover:bg-aurora-purple/20 transition-all duration-300">
              <svg class="w-6 h-6 text-aurora-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-theme-muted mb-1">Email</p>
              <a
                id="email-link"
                class="text-lg font-medium text-theme-primary hover:text-aurora-purple transition-colors duration-300"
              ></a>
            </div>
          </div>

          <!-- Location -->
          <div class="flex items-center gap-4 group">
            <div class="w-14 h-14 rounded-xl glass-card flex items-center justify-center group-hover:bg-aurora-blue/20 transition-all duration-300">
              <svg class="w-6 h-6 text-aurora-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-theme-muted mb-1">{{ languageStore.currentLanguage === 'en' ? 'Location' : 'Localisation' }}</p>
              <p class="text-lg font-medium text-theme-primary">Lyon, France</p>
            </div>
          </div>

          <!-- Availability -->
          <div class="flex items-center gap-4 group">
            <div class="w-14 h-14 rounded-xl glass-card flex items-center justify-center group-hover:bg-green-500/20 transition-all duration-300">
              <div class="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
            </div>
            <div>
              <p class="text-sm text-theme-muted mb-1">Status</p>
              <p class="text-lg font-medium text-green-500">
                {{ languageStore.currentLanguage === 'en' ? 'Available for opportunities' : 'Disponible pour des opportunités' }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Right side - Form -->
      <div class="reveal">
        <form @submit.prevent="handleSubmit" class="glass-card p-8 sm:p-10">
          <!-- Success message -->
          <div
            v-if="isSubmitted"
            class="mb-8 p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-400 text-center"
          >
            <svg class="w-8 h-8 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
            {{ languageStore.currentLanguage === 'en' ? 'Message sent successfully!' : 'Message envoyé avec succès!' }}
          </div>

          <div class="space-y-6" v-else>
            <!-- Name -->
            <div>
              <label for="name" class="block text-sm font-medium text-theme-secondary mb-2">
                {{ languageStore.t.contact.form.name }}
              </label>
              <input
                type="text"
                name="name"
                id="name"
                v-model="form.name"
                required
                class="input-glass"
                :placeholder="languageStore.currentLanguage === 'en' ? 'John Doe' : 'Jean Dupont'"
              />
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-sm font-medium text-theme-secondary mb-2">
                {{ languageStore.t.contact.form.email }}
              </label>
              <input
                type="email"
                name="email"
                id="email"
                v-model="form.email"
                required
                class="input-glass"
                placeholder="john@example.com"
              />
            </div>

            <!-- Message -->
            <div>
              <label for="message" class="block text-sm font-medium text-theme-secondary mb-2">
                {{ languageStore.t.contact.form.message }}
              </label>
              <textarea
                name="message"
                id="message"
                v-model="form.message"
                rows="5"
                required
                class="input-glass resize-none"
                :placeholder="languageStore.currentLanguage === 'en' ? 'Tell me about your project...' : 'Parlez-moi de votre projet...'"
              ></textarea>
            </div>

            <!-- Submit button -->
            <button
              type="submit"
              class="btn-primary w-full justify-center group"
              :disabled="isSubmitting"
            >
              <span v-if="!isSubmitting">{{ languageStore.t.contact.form.send }}</span>
              <span v-else class="flex items-center gap-2">
                <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ languageStore.currentLanguage === 'en' ? 'Sending...' : 'Envoi...' }}
              </span>
              <svg v-if="!isSubmitting" class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          <!-- Decorative elements -->
          <div class="absolute -top-4 -right-4 w-24 h-24 bg-aurora-purple/20 rounded-full blur-2xl pointer-events-none"></div>
          <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-aurora-blue/20 rounded-full blur-2xl pointer-events-none"></div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reveal {
  opacity: 0;
  transform: translateY(30px);
  animation: reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.reveal:nth-child(2) {
  animation-delay: 0.2s;
}

@keyframes reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
