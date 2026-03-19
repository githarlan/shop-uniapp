const fs = require('fs')
const path = require('path')

// 构建目录
const h5Dir = path.resolve(__dirname, '../dist/build/h5')
const jsDir = path.join(h5Dir, 'js')

// 确保 js 目录存在
if (!fs.existsSync(jsDir)) {
  console.log('JS directory does not exist, skipping path fixing')
  process.exit(0)
}

// 读取 js 目录中的所有 JS 文件
const jsFiles = fs.readdirSync(jsDir)

// 修正 JS 文件中的 CSS 引用路径
jsFiles.forEach(jsFile => {
  if (jsFile.endsWith('.js')) {
    const jsFilePath = path.join(jsDir, jsFile)

    try {
      let jsContent = fs.readFileSync(jsFilePath, 'utf8')

      // 修正 CSS 引用路径：./css/ → ../css/
      const originalContent = jsContent
      jsContent = jsContent.replace(/\.\/css\//g, '../css/')

      if (jsContent !== originalContent) {
        fs.writeFileSync(jsFilePath, jsContent, 'utf8')
        console.log(`Fixed CSS paths in: ${jsFile}`)
      }
    } catch (error) {
      console.error(`Failed to fix CSS paths in ${jsFile}:`, error.message)
    }
  }
})

console.log('CSS paths fixed successfully!')
