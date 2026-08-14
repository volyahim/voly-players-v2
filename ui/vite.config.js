import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',           // ← relative paths in index.html, required for FiveM NUI
  build: {
    outDir: '../html',
    emptyOutDir: true,
    assetsDir: '',      // ← JS/CSS land directly in html/, no assets/ subfolder
    sourcemap: false,
  },
  server: {
    port: 3000,
  },
})
