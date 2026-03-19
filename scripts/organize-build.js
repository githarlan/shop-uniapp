const fs = require('fs')
const path = require('path')

// 构建目录
const buildDir = path.resolve(__dirname, '../dist/build/h5')

// 创建目标文件夹
const jsDir = path.join(buildDir, 'js')
const styleDir = path.join(buildDir, 'style')

// 确保目录存在
if (!fs.existsSync(jsDir)) fs.mkdirSync(jsDir, { recursive: true })
if (!fs.existsSync(styleDir)) fs.mkdirSync(styleDir, { recursive: true })

// 读取构建目录中的所有文件
fs.readdirSync(buildDir).forEach(file => {
  const filePath = path.join(buildDir, file)
  const stat = fs.statSync(filePath)

  if (stat.isFile()) {
    // 移动 JS 文件到 js 文件夹
    if (file.endsWith('.js') && !file.startsWith('index.')) {
      const destPath = path.join(jsDir, file)
      fs.renameSync(filePath, destPath)
      console.log(`Moved JS file: ${file} -> js/${file}`)
    }
    // 移动 CSS 文件到 style 文件夹
    else if (file.endsWith('.css')) {
      const destPath = path.join(styleDir, file)
      fs.renameSync(filePath, destPath)
      console.log(`Moved CSS file: ${file} -> style/${file}`)
    }
  }
})

console.log('Build files organized successfully!')
