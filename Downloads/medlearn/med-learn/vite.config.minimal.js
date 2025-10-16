import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Absolute minimal configuration for Vercel
export default defineConfig({
  plugins: [react()]
})
