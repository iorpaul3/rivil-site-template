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
  // ERP images already come in several sizes: <Image> picks one, nothing is processed here
  image: { service: { entrypoint: '@rivil-solutions/site-kit/astro-image' } },
  // one React copy, even when the kit is linked locally (`file:`) with its own node_modules
  vite: { resolve: { dedupe: ['react', 'react-dom'] } },
})
