import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        proxy: {
            '/auth': 'http://localhost:3001',
            '/servicos': 'http://localhost:3001',
            '/agendamentos': 'http://localhost:3001',
        }
    }
})
