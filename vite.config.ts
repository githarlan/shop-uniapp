import { defineConfig } from 'vite'
import path from 'path'
import uni from '@dcloudio/vite-plugin-uni'

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  base: './',
  build: {
    // 开发阶段启用源码映射：https://uniapp.dcloud.net.cn/tutorial/migration-to-vue3.html#需主动开启-sourcemap
    sourcemap: process.env.NODE_ENV === 'development'
  },
  plugins: [
    uni({
      // 自定义manifest.json文件位置
      manifest: {
        file: path.resolve(__dirname, 'src/manifest.json')
      }
    })
  ],
  server: {
    watch: {
      // 监听所有文件（包括新增文件）
      disableGlobbing: false,
      // 不监听node_modules，避免性能问题
      ignored: ['**/node_modules/**'],
      // 监听延迟，避免频繁编译
      interval: 100
    }
  },
  // 针对uniapp小程序的额外配置
  optimizeDeps: {
    // 强制预构建uniapp相关依赖，避免热更新异常
    include: ['@dcloudio/uni-app', '@dcloudio/uni-components']
  }
})
