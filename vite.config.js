import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages serves the site under /<repo-name>/
  base: '/abrar-portfolio/',
  plugins: [react()],
})
