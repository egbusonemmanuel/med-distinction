import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Simple configuration that works everywhere
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})