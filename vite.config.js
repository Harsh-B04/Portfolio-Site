import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// NOTE: If deploying to GitHub Pages at https://username.github.io/repo-name/
// change `base` to `'/repo-name/'`  e.g. base: '/harsh-balaji-portfolio/'
// If deploying to a custom domain or username.github.io root, set base: '/'
export default defineConfig({
  plugins: [react()],
  base: '/',
})
