import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
  ],
  // Ensure the correct base path for GitHub Pages
  base: '/Portfolio/', // Change this if your repo has a different name

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },

  build: {
    outDir: 'dist', // Output directory for production
    assetsDir: 'assets', // Assets folder inside dist
    sourcemap: true, // Helps with debugging
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue', 'pinia'], // Optimize chunk splitting
        }
      }
    }
  },

  // Local development server settings (ignored in GitHub Pages)
  server: {
    port: 5173,
    strictPort: true,
  },

  // Preview server (also ignored in GitHub Pages)
  preview: {
    port: 4173,
    strictPort: true,
  }
})
