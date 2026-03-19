import { defineConfig } from 'vite'
import path from 'path'
import uni from '@dcloudio/vite-plugin-uni'
import viteCompression from 'vite-plugin-compression'
import fs from 'fs-extra'

const isH5 = process.env.UNI_PLATFORM === 'h5'

// 自定义插件：移动 JS + 对应的 .gz/.br 压缩文件到 js/ 目录
const moveJsAndCompressedFilesPlugin = () => ({
  name: 'move-js-and-compressed-files',
  closeBundle: async () => {
    if (!isH5) return // 仅 H5 端执行

    const h5Dir = path.resolve(__dirname, 'dist/build/h5')
    const jsDir = path.resolve(h5Dir, 'js')
    await fs.ensureDir(jsDir) // 确保 js 目录存在

    // 1. 定义需要移动的文件后缀（JS + 压缩包）
    const targetExts = ['.js', '.js.gz', '.js.br']

    // 2. 遍历根目录文件，移动目标文件
    const files = await fs.readdir(h5Dir)
    for (const file of files) {
      // 过滤出 JS 及对应的压缩文件
      const fileExt = path.extname(file)
      if (
        targetExts.includes(fileExt) ||
        (fileExt === '.gz' && file.includes('.js.')) ||
        (fileExt === '.br' && file.includes('.js.'))
      ) {
        const oldPath = path.resolve(h5Dir, file)
        const newPath = path.resolve(jsDir, file)

        // 移动文件（覆盖已存在的）
        await fs.move(oldPath, newPath, { overwrite: true })
      }
    }

    // 3. 修正 index.html 中的 JS 引用（包括压缩文件）
    const htmlPath = path.resolve(h5Dir, 'index.html')
    if (await fs.pathExists(htmlPath)) {
      let html = await fs.readFile(htmlPath, 'utf8')

      // 替换普通 JS 引用：src="xxx.js" → src="js/xxx.js"
      html = html.replace(/src="([^"]+\.js)"/g, (match, src) => {
        if (!src.startsWith('js/')) return `src="js/${src}"`
        return match
      })

      // 替换压缩 JS 引用（如果有）：href="xxx.js.gz" → href="js/xxx.js.gz"
      html = html.replace(/href="([^"]+\.js\.gz)"/g, (match, href) => {
        if (!href.startsWith('js/')) return `href="js/${href}"`
        return match
      })

      // 替换 brotli 压缩引用（如果有）：href="xxx.js.br" → href="js/xxx.js.br"
      html = html.replace(/href="([^"]+\.js\.br)"/g, (match, href) => {
        if (!href.startsWith('js/')) return `href="js/${href}"`
        return match
      })

      await fs.writeFile(htmlPath, html, 'utf8')
    }
  }
})

export default defineConfig({
  plugins: [
    uni({
      manifest: {
        file: path.resolve(__dirname, 'src/manifest.json')
      }
    }),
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
      }),
    // 关键：添加移动 JS + 压缩文件的插件
    isH5 && moveJsAndCompressedFilesPlugin()
  ].filter(Boolean),

  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },

  base: './',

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
  },

  optimizeDeps: {
    include: ['vue', 'pinia', '@dcloudio/uni-app', '@dcloudio/uni-components']
  }
})
