const fs = require('fs')
const path = require('path')

// 构建目录
const h5Dir = path.resolve(__dirname, '../dist/build/h5')
const jsDir = path.join(h5Dir, 'js')

// 确保 js 目录存在
if (!fs.existsSync(jsDir)) {
  console.log('JS directory does not exist, skipping file movement')
  process.exit(0)
}

// 读取根目录中的所有文件
const files = fs.readdirSync(h5Dir)

// 移动 .js.gz 和 .js.br 文件到 js 目录
files.forEach(file => {
  if (file.endsWith('.js.gz') || file.endsWith('.js.br')) {
    const oldPath = path.join(h5Dir, file)
    const newPath = path.join(jsDir, file)

    try {
      fs.renameSync(oldPath, newPath)
      console.log(`Moved: ${file} -> js/${file}`)
    } catch (error) {
      console.error(`Failed to move ${file}:`, error.message)
    }
  }
})

console.log('Compressed JS files moved successfully!')
