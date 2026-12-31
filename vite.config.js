import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/mascaras-vs-cabelleras-landing-page/' : '/',
  plugins: [vue()],
})
