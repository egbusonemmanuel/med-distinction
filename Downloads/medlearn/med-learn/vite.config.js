import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuration for universal deployment
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor'
            }
            if (id.includes('@mui')) {
              return 'mui'
            }
            if (id.includes('three') || id.includes('@react-three') || id.includes('troika')) {
              return 'three'
            }
            return 'vendor'
          }
        }
      }
    }
  },
  optimizeDeps: {
    include: ['@mui/x-date-pickers', '@mui/x-date-pickers-pro'],
    exclude: ['troika-worker-utils']
  }
})
