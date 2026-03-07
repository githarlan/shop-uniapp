/* eslint-env node */
require('@rushstack/eslint-patch/modern-module-resolution')

module.exports = {
  root: true,
  extends: [
    'plugin:vue/vue3-essential',
    'eslint:recommended',
    '@vue/eslint-config-typescript',
    '@vue/eslint-config-prettier'
  ],
  // 为不同文件类型配置环境
  overrides: [
    {
      files: ['scripts/**/*.js'],
      env: {
        node: true // 为scripts目录下的JS文件启用Node.js环境
      },
      rules: {
        '@typescript-eslint/no-var-requires': 'off' // 允许使用require
      }
    },
    {
      files: ['src/config/**/*.js'],
      env: {
        node: true // 为配置文件启用Node.js环境
      }
    }
  ],
  globals: {
    uni: true,
    wx: true,
    WechatMiniprogram: true,
    getCurrentPages: true,
    getApp: true,
    UniApp: true,
    UniHelper: true,
    App: true,
    Page: true,
    Component: true,
    AnyObject: true
  },
  parserOptions: {
    ecmaVersion: 'latest'
  },
  rules: {
    // 只使用 Prettier 进行格式化
    'prettier/prettier': [
      'warn',
      {
        singleQuote: true,
        semi: false,
        printWidth: 80,
        trailingComma: 'none',
        endOfLine: 'auto',
        singleAttributePerLine: false,
        bracketSpacing: true,
        arrowParens: 'avoid',
        vueIndentScriptAndStyle: false
      }
    ],

    // 其他 ESLint 规则
    'vue/multi-word-component-names': ['off'],
    'vue/no-setup-props-destructure': ['off'],
    'vue/no-deprecated-html-element-is': ['off'],
    '@typescript-eslint/no-unused-vars': ['off']
  }
}
