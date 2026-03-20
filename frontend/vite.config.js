import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves sites from a sub-path, so use a relative base for builds.
// Keep '/' for the dev server so routing and HMR behave normally.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? './' : '/',
}))
