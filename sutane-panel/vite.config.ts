import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://fuatvatan-rgb.github.io/sut-paneli/
const pagesBase = process.env.VITE_BASE ?? '/'

export default defineConfig({
  plugins: [react()],
  base: pagesBase,
  server: {
    port: 3004,
    host: true,
    strictPort: true,
  },
  preview: {
    port: 3004,
    host: true,
    strictPort: true,
  },
})
