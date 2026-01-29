import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    // 配置路径别名，方便组件导入
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    port: 5173, // 启动端口
    open: true, // 自动打开浏览器
    cors: true // 允许跨域
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true, // 支持 Less 内联 JavaScript
      }
    }
  }
})