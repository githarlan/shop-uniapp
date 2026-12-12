import { defineConfig } from 'vite'
import path from 'path'
import uni from '@dcloudio/vite-plugin-uni'
import viteCompression from 'vite-plugin-compression'

const isH5 = process.env.UNI_PLATFORM === 'h5'

export default defineConfig({
  plugins: [
    uni(),
    // H5 开启 gzip + brotli 压缩
    isH5 &&
      viteCompression({
        algorithm: 'gzip',
        threshold: 10240, // 10KB 以上才压缩
        ext: '.gz',
        deleteOriginFile: false // 保留原文件
      }),
    isH5 &&
      viteCompression({
        algorithm: 'brotliCompress',
        threshold: 10240,
        ext: '.br',
        deleteOriginFile: false
      })
  ].filter(Boolean),

  server: {
    port: 3600
  },

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },

  // history 路由必须用绝对路径，否则深链接刷新时静态资源会拼到错误目录
  base: '/',

  build: {
    sourcemap: process.env.NODE_ENV === 'development',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: process.env.NODE_ENV === 'production',
        drop_debugger: true
      }
    },
    outDir: 'dist/build/h5',
    assetsDir: '', // 清空 assets 目录，避免嵌套
    cssCodeSplit: isH5,
    rollupOptions: {
      output: {
        // CSS/图片等静态资源分类（不受 uniapp 影响）
        assetFileNames: assetInfo => {
          if (!assetInfo.name) return 'static/others/[name]-[hash][extname]'
          const ext = path.extname(assetInfo.name).toLowerCase()
          if (/\.(css|less|scss)$/.test(ext))
            return 'css/[name]-[hash][extname]'
          if (/\.(png|jpe?g|gif|svg|webp)$/.test(ext))
            return 'static/images/[name]-[hash][extname]'
          if (/\.(woff2?|ttf|otf)$/.test(ext))
            return 'static/fonts/[name]-[hash][extname]'
          return 'static/others/[name]-[hash][extname]'
        }
      }
    }
  }
})
