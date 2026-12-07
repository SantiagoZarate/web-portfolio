// @ts-check
import { unified } from '@astrojs/markdown-remark'
import { defineConfig } from 'astro/config'

import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  site: 'https://santiagozarate.com',
  output: 'static',
  compressHTML: true,

  markdown: {
    processor: unified(),
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
