import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,          // слушает все IP
    strictPort: false,   // выбирает свободный порт автоматически
    allowedHosts: 'all', // разрешает любые внешние хосты
    cors: true           // разрешает запросы с внешних сайтов
  }
})