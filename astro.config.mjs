import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import react from '@astrojs/react'

export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [react()],
  server: { port: 4321 },
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  // pozele din ERP au deja variantele lor: <Image> alege varianta, nu prelucrează nimic pe serverul site-ului
  image: { service: { entrypoint: '@rivil-solutions/site-kit/astro-image' } },
  // un singur React, și când kitul e legat local (`file:`) cu propriul node_modules
  vite: { resolve: { dedupe: ['react', 'react-dom'] } },
})
