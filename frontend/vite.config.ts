import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  // Un id por build: invalida lo que la app del trabajador guardó para leer sin conexión (la forma de los datos pudo cambiar).
  define: {
    'import.meta.env.VITE_BUILD_ID': JSON.stringify(String(Date.now())),
  },
  plugins: [
    react(),
    tailwindcss(),
    // PWA de los tres paneles: manifest e iconos (generados con `pnpm generate-pwa-assets`) y un service worker que
    // guarda los archivos de la app. Los datos (/api) y las imágenes subidas (/files) siempre van a la red.
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Jormenda',
        short_name: 'Jormenda',
        description: 'Registro electrónico de la jornada laboral: entradas, descansos, salidas, horas extra y avisos.',
        lang: 'es-MX',
        start_url: '/iniciar-sesion',
        scope: '/',
        display: 'standalone',
        orientation: 'any',
        background_color: '#F7F4F0',
        theme_color: '#C4202B',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/^\/api\//, /^\/files\//],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  // En desarrollo, /api va a Express como en producción lo hace Nginx: mismo origen, así la cookie de sesión funciona igual.
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:4000',
    },
  },
})
