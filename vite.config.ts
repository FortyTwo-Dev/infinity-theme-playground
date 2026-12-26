import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const resolvePath = (path: string) => fileURLToPath(new URL(path, import.meta.url))

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolvePath('./src'),
      // Resolve both libraries straight from their source so an edit in
      // ../infinitylib is picked up live by Vite, without a build or reinstall.
      '@infinitylib/infinity-theme': resolvePath(
        '../../infinitylib/infinity-theme/src/css/index.css',
      ),
      '@infinitylib/infinity-theme-vue': resolvePath(
        '../../infinitylib/infinity-theme-vue/src/index.ts',
      ),
    },
  },
  server: {
    fs: {
      // The libraries live outside the application root.
      allow: [resolvePath('../..')],
    },
  },
})
