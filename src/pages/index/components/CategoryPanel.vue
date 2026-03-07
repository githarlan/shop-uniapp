<script setup lang="ts">
import type { CategoryItem } from '@/types/home/home'

// 图片加载错误处理
const onImageError = (e: any) => {
  console.log('分类图标加载失败:', e.detail)
}

// 图片加载成功
const onImageLoad = (e: any) => {
  console.log('分类图标加载成功')
}

// 获取安全的图片URL（HTTP自动转HTTPS）
const getSafeImageUrl = (url: string) => {
  // if (url.startsWith('http://')) {
  //   return url.replace('http://', 'https://')
  // }
  return url
}

// 定义 props 接收数据
defineProps<{
  list: CategoryItem[]
}>()
</script>

<template>
  <view class="category">
    <navigator
      class="category-item"
      hover-class="none"
      url="/pages/index/index"
      v-for="item in list"
      :key="item.id"
    >
      <image
        class="icon"
        :src="getSafeImageUrl(item.icon)"
        @error="onImageError"
        @load="onImageLoad"
      ></image>
      <text class="text">{{ item.name }}</text>
    </navigator>
  </view>
</template>

<style lang="scss">
/* 前台类目 */
.category {
  margin: 20rpx 0 0;
  padding: 10rpx 0;
  display: flex;
  flex-wrap: wrap;
  min-height: 328rpx;

  .category-item {
    width: 150rpx;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    box-sizing: border-box;

    .icon {
      width: 100rpx;
      height: 100rpx;
    }
    .text {
      font-size: 26rpx;
      color: #666;
    }
  }
}
</style>
