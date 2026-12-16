import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Local/dev default is `/`. Pages build uses relative `./` so the SPA
// is not blank when opened from github.io/sut-paneli/ OR a local static server.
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
