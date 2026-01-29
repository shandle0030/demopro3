import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

import Components from 'unplugin-vue-components/vite'
import { AntDesignVueResolver } from 'unplugin-vue-components/resolvers'
import path from 'path'
import { fileURLToPath } from 'url'

// 解决__dirname在ESModule中的缺失问题
const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [
    vue(),
    // 自动按需导入Antd组件和样式（4.x推荐）
    Components({
      resolvers: [
        AntDesignVueResolver(
          {
            importStyle: 'css-in-js',
            //importStyle: 'css' // 按需导入css样式，无需手动引入全量样式
          }
        )
      ]
    })
  ],
  // 路径别名（@ 指向 src）
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  // CSS 预处理器配置
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
        // 全局引入Less变量（可选）
        additionalData: `@import "@/assets/styles/variables.less";`
      }
    }
  },
  // 开发服务器配置
  server: {
    port: 8080, // 启动端口
    open: true, // 自动打开浏览器
    host: '0.0.0.0', // 允许局域网访问
    proxy: {
      // 接口代理（适配真实后端，可选）
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  // 打包优化
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks: {
          // 第三方依赖分包
          vendor: ['vue', 'vue-router', 'pinia', 'ant-design-vue', 'axios']
        }
      }
    }
  }
})