// 构建脚本：处理manifest.json中的占位符
const fs = require('fs')
const path = require('path')

// 读取配置文件
const configPath = path.resolve(__dirname, '../src/config/app.config.js')
const manifestPath = path.resolve(__dirname, '../src/manifest.json')
const outputPath = path.resolve(__dirname, '../src/manifest.json') // 输出到src目录

// 动态导入配置文件
const config = require(configPath).default

// 读取manifest.json
let manifestContent = fs.readFileSync(manifestPath, 'utf8')

// 替换占位符
manifestContent = manifestContent.replace('{{wxAppId}}', config.wxAppId)

// 写入构建后的manifest.json（覆盖原文件）
fs.writeFileSync(outputPath, manifestContent)

console.log('✅ manifest.json构建完成，appid已安全配置')
console.log('当前环境:', process.env.NODE_ENV || 'development')
console.log('使用的appid:', config.wxAppId)
console.log('输出位置:', outputPath)
