import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  site: process.env.SITE_URL || 'https://my-personal-portfolio-theta-lime.vercel.app',
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast' } },
  integrations: [react(), sitemap({ filter: (url) => !url.endsWith('/404/') })],
  vite: { plugins: [tailwind()] },
  devToolbar: { enabled: false },
})
