import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Tambahkan atau pastikan blok 'test' ini ada dan benar
  test: {
    globals: true,
    environment: 'jsdom',
  },
})