/** 设备像素比，用于把 rpx 尺寸换算成图片实际需要的物理像素 */
const dpr = (() => {
  try {
    return uni.getSystemInfoSync().pixelRatio || 1
  } catch (error) {
    return 1
  }
})()

/** 只有 OSS / 云存储地址才支持图片处理参数 */
const isOssUrl = (url: string) =>
  /^https?:\/\//.test(url) && /(aliyuncs\.com|myqcloud\.com)/.test(url)

export interface ImageProcessOptions {
  /** 压缩质量，默认 80 */
  quality?: number
  /** 输出格式，默认 webp */
  format?: 'webp' | 'jpg' | 'png'
  /** 缩放方式，默认 lfit（等比缩放不裁剪） */
  mode?: 'lfit' | 'fill'
}

/**
 * 按 CSS 宽度（rpx）和设备像素比生成对应档位的图片地址
 * 例：getImageUrl(url, 304) -> ...?x-oss-process=image/resize,w_456,m_lfit/quality,q_80/format,webp
 * 非 OSS 地址、已经带处理参数的地址原样返回
 */
export const getImageUrl = (
  url: string | undefined,
  rpxWidth = 0,
  options: ImageProcessOptions = {}
) => {
  if (!url) return ''
  if (!isOssUrl(url) || url.includes('x-oss-process=')) return url

  const { quality = 80, format = 'webp', mode = 'lfit' } = options
  const width = rpxWidth > 0 ? Math.round(uni.upx2px(rpxWidth) * dpr) : 0
  const process = width
    ? `image/resize,w_${width},m_${mode}/quality,q_${quality}/format,${format}`
    : `image/quality,q_${quality}/format,${format}`

  return `${url}${url.includes('?') ? '&' : '?'}x-oss-process=${process}`
}
