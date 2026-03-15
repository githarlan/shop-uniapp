import { http } from '@/utils/http'
import type { SearchParams } from '@/types/search/search'

export const getSearchAPI = (params: SearchParams = {}) => {
  return http({
    method: 'POST',
    url: '/search/all',
    data: {
      page: params.page || 1,
      pageSize: params.pageSize || 10,
      keyword: params.keyword || '',
      associatedIds: params.associatedIds || [],
      categoryId: params.categoryId || '',
      brandId: params.brandId || '',
      onlyDiscount: params.onlyDiscount || false,
      sortField: params.sortField || '',
      sortMethod: params.sortMethod || ''
    }
  })
}
