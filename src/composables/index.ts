// src/composables/index.ts

import type { XtxGuessInstance } from '@/types/components'
import { abortPageRequests, getCurrentPageToken } from '@/utils/http'
import { onUnload } from '@dcloudio/uni-app'
import { ref } from 'vue'

/**
 * 猜你喜欢组合式函数
 */
export const useGuessList = () => {
  // 获取猜你喜欢组件实例
  const guessRef = ref<XtxGuessInstance>()

  // 滚动触底事件
  const onScrolltolower = () => {
    guessRef.value?.getMore()
  }

  // 返回 ref 和事件处理函数
  return { guessRef, onScrolltolower }
}

/**
 * 页面卸载时取消该页面进行中的请求，避免卸载后继续 setData
 */
export const useRequestAbort = () => {
  onUnload(() => {
    abortPageRequests(getCurrentPageToken())
  })
}
