import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Identificador único de cada despliegue (para el aviso "hay una versión nueva")
const BUILD_ID = String(Date.now())

export default defineConfig({
  define: { __BUILD_ID__: JSON.stringify(BUILD_ID) },
  plugins: [
    react(),
    {
      name: 'areso-version-json',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD_ID }) })
      }
    },
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'ARESO — Gestión de equipo',
        short_name: 'ARESO',
        theme_color: '#2d5be3',
        background_color: '#f5f6fa',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: '/areso-icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/areso-icon-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})
