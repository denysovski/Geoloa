import { defineConfig } from 'vite'
export default defineConfig({
  base: '/Geoloa/',
  build: { target: 'es2020', cssMinify: true, assetsInlineLimit: 0 },
})
