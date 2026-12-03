import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The package locates its assets relative to its own files, which pre-bundling would break.
  optimizeDeps: { exclude: ['img-auto-parallax'] },
})
