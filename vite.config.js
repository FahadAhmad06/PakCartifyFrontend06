import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server:{
    proxy: {
      '/api': {
        target: 'https://pakcartifybackend06-51482d17-b7d7c6b7d0f5dbdt.uaenorth-01.azurewebsites.net',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
