import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cmsApiPlugin } from './server/cmsPlugin'

export default defineConfig({
  plugins: [react(), tailwindcss(), cmsApiPlugin()],
  server: {
    watch: {
      ignored: [
        '**/.cms-store/**',
        '**/server/*.json',
        '**/public/cms-data.json',
        '**/public/assets/uploads/**',
      ],
    },
  },
})
