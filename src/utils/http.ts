import { useMemberStore } from '@/stores'

// 添加拦截器:
//    拦截request 请求
//    拦截uploadFile文件上传
// TODO:
//    1.非http开头需拼接地址
//    2.请求超时
//    3.添加小程序端请求头标识4.添加token 请求头标识
//    https://pcapi-xiaotuxian-front-devtest.itheima.net
// const baseURL = import.meta.env.DEV
//   ? 'http://localhost:6060/api'
//   : 'https://tian.ntotl.cn/api'

// const baseURL = import.meta.env.DEV
//   ? 'https://pcapi-xiaotuxian-front-devtest.itheima.net'
//   : 'https://tian.ntotl.cn/api'

const baseURL = import.meta.env.DEV
  ? 'https://pcapi-xiaotuxian-front-devtest.itheima.net'
  : 'https://pcapi-xiaotuxian-front-devtest.itheima.net'

// 添加拦截器
const httpInterceptor = {
  // 拦截前触发
  invoke(options: UniApp.RequestOptions) {
    // 1. 非 http 开头需拼接地址
    if (!options.url.startsWith('http')) {
      options.url = baseURL + options.url
    }
    // 2. 请求超时
    options.timeout = 30000
    // 3. 添加小程序端请求头标识
    options.header = {
      ...options.header,
      'source-client': 'miniapp'
    }
    // 4. 添加 token 请求头标识
    const memberStore = useMemberStore()
    const token = memberStore.profile?.token
    if (token) {
      options.header.Authorization = token
    }
  }
}

uni.addInterceptor('request', httpInterceptor)
uni.addInterceptor('uploadFile', httpInterceptor)

// 请求函数
// UniApp.Requestoptions@param
// @returns Promise
// 1.返回 Promise 对象
// 2.请求成功
//    2.1 提取核心数据 res.data
//    2.2添加类型，支持泛型
// 3.请求失败
//    3.1网络错误->提示用户换网络
//    3.2 401错误->清理用户信息，跳转到登录页
//    3.3其他错误->根据后端错误信息轻提示

interface Data<T> {
  code: string
  msg: string
  result: T
}

export const http = <T>(options: UniApp.RequestOptions) => {
  return new Promise<Data<T>>((resolve, reject) => {
    uni.request({
      ...options,
      success(res) {
        // 2.1 提取核心数据 res.data
        // 2.2添加类型，支持泛型
        if (res.statusCode === 200) {
          resolve(res.data as Data<T>)
        } else if (res.statusCode === 401) {
          // 2.3 401错误->清理用户信息，跳转到登录页
          useMemberStore().clearProfile()
          uni.navigateTo({ url: '/pages/login/login' })
          reject(res)
        } else {
          // 3.3其他错误->根据后端错误信息轻提示
          uni.showToast({
            icon: 'none',
            title: (res.data as any).message || '请求错误'
          })
          reject(res)
        }
      },
      fail(err) {
        reject(err)
      }
    })
  })
}
