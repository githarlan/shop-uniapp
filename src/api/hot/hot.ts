import { http } from '@/utils/http'
import type { PageParams } from '@/types/common/global'
import type { HotResult } from '@/types/hot/hot'

type HotParams = PageParams & { subType?: string }

/**
 * 特惠推荐
 * @param url 接口路径
 * @param data 分页参数
 */
export const getHotRecommendAPI = (url: string, data?: HotParams) => {
  return http<HotResult>({
    method: 'GET',
    url,
    data
  })
}
