import { useMemberStore } from '@/stores'

const baseURL = 'https://pcapi-xiaotuxian-front-devtest.itheima.net'

/** 后端统一响应结构 */
export interface Data<T> {
  code: string
  msg: string
  result: T
}

interface HttpOptions extends UniApp.RequestOptions {
  /** 失败重试次数，默认 GET 2 次、其他方法 0 次 */
  retry?: number
  /** 是否参与并发去重，默认 GET 开启 */
  dedupe?: boolean
}

/** 请求被页面卸载取消时的错误标记 */
export interface AbortedError {
  __aborted: true
  errMsg: string
}

// ---------------- 请求拦截器 ----------------
// TODO:
//    1.非http开头需拼接地址
//    2.请求超时
//    3.添加小程序端请求头标识
//    4.添加token 请求头标识
const httpInterceptor = {
  invoke(options: UniApp.RequestOptions) {
    if (!options.url.startsWith('http')) {
      options.url = baseURL + options.url
    }
    options.timeout = 30000
    options.header = {
      ...options.header,
      'source-client': 'miniapp'
    }
    const memberStore = useMemberStore()
    const token = memberStore.profile?.token
    if (token) {
      options.header.Authorization = token
    }
  }
}

uni.addInterceptor('request', httpInterceptor)
uni.addInterceptor('uploadFile', httpInterceptor)

// ---------------- 并发去重 ----------------
// 相同 GET 请求共享同一个 Promise，避免下拉刷新与触底分页同时触发时重复打请求
const inflight = new Map<string, Promise<Data<unknown>>>()

const buildKey = (options: HttpOptions) => {
  const method = (options.method || 'GET').toUpperCase()
  return `${method}::${options.url}::${JSON.stringify(options.data ?? {})}`
}

// ---------------- 页面卸载取消 ----------------
// 给当前页面打上唯一 token，请求记录归属页面，页面卸载时只取消它自己的请求
let pageTokenSeed = 0

export const getCurrentPageToken = (): string => {
  try {
    const pages = getCurrentPages()
    const page = pages[pages.length - 1] as any
    if (!page) return 'app'
    if (!page.__httpToken) page.__httpToken = `page-${++pageTokenSeed}`
    return page.__httpToken as string
  } catch (error) {
    return 'app'
  }
}

const pendingTasks = new Map<
  number,
  { task?: UniApp.RequestTask; pageToken: string }
>()
let requestSeed = 0

/**
 * 取消进行中的请求
 * @param pageToken 只取消该页面的请求，不传则取消全部
 */
export const abortPageRequests = (pageToken?: string) => {
  pendingTasks.forEach((entry, id) => {
    if (!pageToken || entry.pageToken === pageToken) {
      entry.task?.abort()
      pendingTasks.delete(id)
    }
  })
}

// ---------------- 401 单飞 ----------------
// 首页 Promise.all 并发 3 个请求，token 过期时会连续跳 3 次登录页，这里只处理一次
let redirecting401 = false

const handleUnauthorized = () => {
  useMemberStore().clearProfile()
  if (redirecting401) return
  redirecting401 = true

  const pages = getCurrentPages()
  const currentRoute = (pages[pages.length - 1] as any)?.route
  const reset = () => {
    setTimeout(() => (redirecting401 = false), 500)
  }

  if (currentRoute === 'pages/login/login') {
    reset()
    return
  }
  uni.navigateTo({
    url: '/pages/login/login',
    complete: reset
  })
}

// ---------------- 单次请求 ----------------
const send = <T>(options: HttpOptions) =>
  new Promise<Data<T>>((resolve, reject) => {
    const id = ++requestSeed
    const task = uni.request({
      ...options,
      success(res) {
        if (res.statusCode === 200) {
          resolve(res.data as Data<T>)
        } else if (res.statusCode === 401) {
          handleUnauthorized()
          reject({ ...res, __unauthorized: true })
        } else {
          uni.showToast({
            icon: 'none',
            title: (res.data as any)?.message || '请求错误'
          })
          reject(res)
        }
      },
      fail(err) {
        const errMsg = (err as any)?.errMsg || ''
        // 页面卸载主动 abort，不做任何提示，交给调用方识别
        if (errMsg.includes('abort')) {
          reject({ __aborted: true, errMsg } as AbortedError)
          return
        }
        reject(err)
      },
      complete() {
        pendingTasks.delete(id)
      }
    })
    pendingTasks.set(id, { task, pageToken: getCurrentPageToken() })
  })

const sleep = (ms: number) =>
  new Promise<void>(resolve => setTimeout(resolve, ms))

// ---------------- 重试（仅幂等的 GET / 5xx / 网络错误） ----------------
const sendWithRetry = async <T>(
  options: HttpOptions,
  method: string
): Promise<Data<T>> => {
  const retry = options.retry ?? (method === 'GET' ? 2 : 0)
  let attempt = 0

  for (;;) {
    try {
      return await send<T>(options)
    } catch (error: any) {
      if (error?.__aborted || error?.__unauthorized) throw error
      const retryable =
        error?.statusCode === undefined || error.statusCode >= 500
      if (!retryable || attempt >= retry) throw error

      attempt++
      // 指数退避 + 随机抖动，避免多个请求同一时刻重试形成洪峰
      const backoff = Math.min(3000, 300 * 2 ** (attempt - 1))
      await sleep(backoff + Math.random() * 200)
    }
  }
}

/**
 * 统一请求函数
 * - GET 并发去重
 * - GET 失败指数退避重试
 * - 401 单飞，避免并发请求重复跳转登录页
 * - 页面卸载时可通过 abortPageRequests 取消
 */
export const http = <T>(options: HttpOptions): Promise<Data<T>> => {
  const method = (options.method || 'GET').toUpperCase()
  const dedupe = options.dedupe ?? method === 'GET'

  if (!dedupe) {
    return sendWithRetry<T>(options, method)
  }

  const key = buildKey(options)
  const cached = inflight.get(key)
  if (cached) {
    return cached as Promise<Data<T>>
  }

  const request = sendWithRetry<T>(options, method)
  inflight.set(key, request as Promise<Data<unknown>>)
  // 成功或失败都要清理，避免失败后后续请求一直复用同一个 rejected Promise
  const clear = () => inflight.delete(key)
  request.then(clear, clear)

  return request
}
