import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // listen on all interfaces (IPv4 + IPv6 localhost) — fixes
    // '127.0.0.1 refuses to connect' while localhost works
    host: true,
    port: 5173,
  },
})
