import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'

export default defineConfig({
  plugins: [
    vue(),
    // tailwindcss()
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@platform': resolve(__dirname, 'src/@platform')
    }
  },
  server: {
    port: 3005,
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  },
  optimizeDeps: {
    include: ['epic-designer', '@epic-designer/element-plus']
  },
  build: {
    // 代码分割优化
    rollupOptions: {
      output: {
        // 手动分割代码块
        manualChunks: {
          // Vue 核心库
          'vue-vendor': ['vue', 'vue-router', 'pinia', 'vue-i18n'],
          // UI 组件库 - Element Plus
          'element-plus': ['element-plus', '@element-plus/icons-vue'],
          // 图表库 - ECharts
          'echarts': ['echarts', 'vue-echarts'],
          // 文档处理库
          'document-utils': ['docxtemplater', 'pizzip', 'mammoth', 'file-saver'],
          // PDF 处理
          'pdf': ['pdfjs-dist'],
          // Vue Flow 工作流
          'vue-flow': ['@vue-flow/core', '@vue-flow/controls', '@vue-flow/background'],
          // Arco Design
          'arco-design': ['@arco-design/web-vue', '@ant-design/icons-vue'],
          // Ant Design Vue
          'ant-design-vue': ['ant-design-vue']
        }
      }
    },
    // 启用 CSS 代码分割
    cssCodeSplit: true,
    // 启用源码 sourcemap（生产环境可关闭）
    sourcemap: false,
    // 块大小警告阈值
    chunkSizeWarningLimit: 1000,
    // 使用 esbuild 压缩（内置，无需额外安装）
    minify: 'esbuild'
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.spec.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html']
    }
  }
})
