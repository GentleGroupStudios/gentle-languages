import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// The admin talks to the API through same-origin /api (Vite proxy in development, Vercel rewrite in production),
// so the httpOnly refresh cookie (SameSite=Strict) is sent and no token is kept in persistent storage.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@gentle/shared-types': fileURLToPath(new URL('../../packages/shared-types/src/index.ts', import.meta.url)) } },
  server: {
    port: 5173,
    proxy: { '/api': { target: process.env.VITE_DEV_API_PROXY ?? 'http://localhost:5080', changeOrigin: false } },
  },
  build: { sourcemap: false },
})
