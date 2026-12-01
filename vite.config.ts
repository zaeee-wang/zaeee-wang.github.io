import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // three.js is its own lazily loaded chunk (~680 kB raw, ~173 kB gzip)
  build: { chunkSizeWarningLimit: 750 },
})
