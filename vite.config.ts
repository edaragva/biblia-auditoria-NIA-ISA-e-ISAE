import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' = funciona en GitHub Pages sin importar el nombre del repo.
// No lo cambies a '/' porque en Pages se rompen los CSS/JS.
export default defineConfig({
  plugins: [react()],
  base: './',
})
