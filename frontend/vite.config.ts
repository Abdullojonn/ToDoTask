import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const { BACKEND_URL } = loadEnv(mode, process.cwd(), 'BACKEND_')
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': { target: BACKEND_URL || 'http://localhost:5000', changeOrigin: true },
      },
    },
  }
})
