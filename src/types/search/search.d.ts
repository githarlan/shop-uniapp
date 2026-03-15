import type { PageParams } from '@/types/common/global'

/** 搜索请求参数类型 */
export type SearchParams = PageParams & {
  /** 搜索关键词 */
  keyword?: string
  /** 关联ID列表 */
  associatedIds?: string[]
  /** 分类ID */
  categoryId?: string
  /** 品牌ID */
  brandId?: string
  /** 仅显示折扣商品 */
  onlyDiscount?: boolean
  /** 排序字段 */
  sortField?: string
  /** 排序方式 */
  sortMethod?: string
}
