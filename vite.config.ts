import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['@electric-sql/pglite', '@electric-sql/pglite-sync'],
  },
  build: {
    target: 'esnext', // Required for top-level await used in PGlite initialization
  },
  server: {
    headers: {
      // Required for SharedArrayBuffer / OPFS used by PGLite
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
})
