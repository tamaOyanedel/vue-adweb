import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(), // Opcional: habilita DevTools en modo desarrollo
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)), // Soporte para rutas @/...
    },
  },
  server: {
    port: 5173, // Puedes cambiarlo si tienes conflicto de puertos
    open: true, // Abre automáticamente el navegador al iniciar `npm run dev`
  },
  build: {
    sourcemap: true, // Útil para depuración
    outDir: 'dist',
  },
  base: '/'
})
