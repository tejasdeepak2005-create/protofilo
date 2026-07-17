import { defineConfig } from 'vite'

export default defineConfig({
  // Setting base to './' ensures all assets are resolved using relative paths.
  // This makes the production build work out-of-the-box on GitHub Pages, 
  // Vercel, Netlify, or even when opening index.html directly from your folder.
  base: './',
})
