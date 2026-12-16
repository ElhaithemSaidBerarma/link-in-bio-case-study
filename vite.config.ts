import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/link-in-bio-case-study/',
  plugins: [react(), tailwindcss()],
})
