const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')

console.log('🚀 开始构建 H5 项目...')

// 1. 替换环境变量
console.log('📝 步骤 1: 替换环境变量')
try {
  // 读取环境变量
  const envFile = '.env.production'
  const envPath = path.resolve(__dirname, '..', envFile)

  if (!fs.existsSync(envPath)) {
    console.error(`❌ 错误: ${envFile} 文件不存在`)
    process.exit(1)
  }

  // 读取环境变量文件
  const envContent = fs.readFileSync(envPath, 'utf8')
  const envVars = {}

  // 解析环境变量
  envContent.split('\n').forEach(line => {
    const match = line.match(/^([^#\s=]+)\s*=\s*(.*)$/)
    if (match) {
      envVars[match[1]] = match[2]
    }
  })

  // 读取manifest.json文件
  const manifestPath = path.resolve(__dirname, '..', 'src', 'manifest.json')
  let manifestContent = fs.readFileSync(manifestPath, 'utf8')

  // 替换环境变量
  Object.keys(envVars).forEach(key => {
    const placeholder = `__${key}__`
    const regex = new RegExp(placeholder, 'g')
    manifestContent = manifestContent.replace(regex, envVars[key])
  })

  // 写回manifest.json文件
  fs.writeFileSync(manifestPath, manifestContent)
  console.log('✅ 环境变量已替换到 manifest.json')
} catch (error) {
  console.error('❌ 替换环境变量失败:', error.message)
  process.exit(1)
}

// 2. 执行 uni-app 构建
console.log('🔨 步骤 2: 执行 uni-app 构建')
try {
  execSync('uni build', { stdio: 'inherit' })
  console.log('✅ uni-app 构建完成')
} catch (error) {
  console.error('❌ uni-app 构建失败:', error.message)
  process.exit(1)
}

// 3. 移动压缩文件到 js 目录
console.log('📁 步骤 3: 组织构建文件')
const h5Dir = path.resolve(__dirname, '../dist/build/h5')
const jsDir = path.join(h5Dir, 'js')

// 确保 js 目录存在
if (!fs.existsSync(jsDir)) {
  console.log('⚠️ JS 目录不存在，跳过文件移动')
  process.exit(0)
}

// 移动 .js.gz 和 .js.br 文件到 js 目录
try {
  const files = fs.readdirSync(h5Dir)
  let movedCount = 0

  files.forEach(file => {
    if (file.endsWith('.js.gz') || file.endsWith('.js.br')) {
      const oldPath = path.join(h5Dir, file)
      const newPath = path.join(jsDir, file)

      try {
        fs.renameSync(oldPath, newPath)
        movedCount++
        console.log(`📦 移动: ${file} -> js/${file}`)
      } catch (error) {
        console.error(`❌ 移动 ${file} 失败:`, error.message)
      }
    }
  })

  console.log(`✅ 已移动 ${movedCount} 个压缩文件到 js 目录`)
} catch (error) {
  console.error('❌ 移动压缩文件失败:', error.message)
}

// 4. 修正 JS 文件中的 CSS 引用路径
console.log('🔧 步骤 4: 修正 CSS 引用路径')
try {
  const jsFiles = fs.readdirSync(jsDir)
  let fixedCount = 0

  jsFiles.forEach(jsFile => {
    if (jsFile.endsWith('.js')) {
      const jsFilePath = path.join(jsDir, jsFile)

      try {
        let jsContent = fs.readFileSync(jsFilePath, 'utf8')
        const originalContent = jsContent

        // 修正 CSS 引用路径：./css/ → ../css/
        jsContent = jsContent.replace(/\.\/css\//g, '../css/')

        if (jsContent !== originalContent) {
          fs.writeFileSync(jsFilePath, jsContent, 'utf8')
          fixedCount++
          console.log(`✅ 修正: ${jsFile} 中的 CSS 路径`)
        }
      } catch (error) {
        console.error(`❌ 修正 ${jsFile} 失败:`, error.message)
      }
    }
  })

  console.log(`✅ 已修正 ${fixedCount} 个 JS 文件中的 CSS 引用路径`)
} catch (error) {
  console.error('❌ 修正 CSS 引用路径失败:', error.message)
}

console.log('🎉 H5 构建流程完成！')
console.log('📁 文件结构:')
console.log('   - JS 文件: dist/build/h5/js/')
console.log('   - CSS 文件: dist/build/h5/css/')
console.log('   - 图片资源: dist/build/h5/static/images/')
console.log('   - 字体资源: dist/build/h5/static/fonts/')
