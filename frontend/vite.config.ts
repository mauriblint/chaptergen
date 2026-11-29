/// <reference types="vite-ssg" />
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  server: {
    port: 5193,
    proxy: {
      '/api': {
        target: 'http://localhost:3006',
        changeOrigin: true,
      },
    },
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    includedRoutes: () => [
      '/',
      '/podcast-chapters',
      '/es',
      '/es/capitulos-podcast',
      '/pricing',
      '/es/precios',
      '/video-to-text',
      '/es/video-a-texto',
      '/subtitle-generator',
      '/es/generador-de-subtitulos',
      '/guides/chatgpt-youtube-chapters',
      '/es/guias/capitulos-youtube-chatgpt',
      '/guides/add-chapters-to-youtube',
      '/es/guias/agregar-capitulos-youtube',
      '/guides/youtube-chapters-not-showing',
      '/es/guias/capitulos-youtube-no-aparecen',
      '/youtube-chapters-checker',
      '/es/verificador-capitulos-youtube',
      '/about',
      '/es/acerca-de',
      '/privacy',
      '/es/privacidad',
      '/terms',
      '/es/terminos',
      '/404',
      '/login',
      '/library',
      '/new',
      '/settings',
      '/billing',
      '/support',
    ],
  },
})
