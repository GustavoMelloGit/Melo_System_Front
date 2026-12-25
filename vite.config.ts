import { sentryVitePlugin } from '@sentry/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // The user decides when to update, so a new deploy never reloads a half-filled form.
      registerType: 'prompt',
      manifest: {
        id: '/',
        name: 'Melo System',
        short_name: 'Melo',
        description: 'Melo System',
        lang: 'pt-BR',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Only the app shell is cached. API responses always come from the network.
        globPatterns: ['**/*.{js,css,html}'],
      },
    }),
    sentryVitePlugin({
      org: 'gustavo-f0',
      project: 'gustavo-f0',
    }),
  ],

  build: {
    sourcemap: true,
  },
})
