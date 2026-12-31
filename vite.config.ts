import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative paths let the built app run from any folder on a web host.
  base: './',
  plugins: [react()],
})
