const fs = require('fs')
const path = require('path')

// 读取环境变量
const envFile = '.env.production'
const envPath = path.resolve(__dirname, '..', envFile)

if (!fs.existsSync(envPath)) {
  console.error(`Error: ${envFile} file not found`)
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

console.log('Environment variables replaced in manifest.json')
