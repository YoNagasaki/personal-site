import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: { '/api/stats': 'http://127.0.0.1:8787' },
    open: false
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    license: { fileName: 'third-party-licenses.md' },
    // 将 PDF 的字体和压缩依赖分开，避免 Windows 构建时生成过大的单个中间文件。
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/@pdf-lib/') || id.includes('/node_modules/pako/')) return 'pdf-codecs'
        }
      }
    },
    chunkSizeWarningLimit: 900
  }
})
