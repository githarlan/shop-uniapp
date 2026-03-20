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
  if (url.startsWith('http://')) {
    return url.replace('http://', 'https://')
  }
  return url
}

// 定义 props 接收数据
defineProps<{
  list: CategoryItem[]
}>()

// 点击分类处理
const handleCategoryClick = (item: CategoryItem) => {
  console.log('点击分类:', item.name, 'ID:', item.id)

  // 使用全局存储传递分类ID
  uni.setStorageSync('selectedCategoryId', item.id)

  uni.switchTab({
    url: '/pages/category/category'
  })
}
</script>

<template>
  <view class="category">
    <view
      class="navigator-item"
      v-for="item in list"
      :key="item.id"
      @tap="handleCategoryClick(item)"
    >
      <image
        class="icon"
        :src="getSafeImageUrl(item.icon)"
        @error="onImageError"
        @load="onImageLoad"
      ></image>
      <text class="text">{{ item.name }}</text>
    </view>
  </view>
</template>

<style lang="scss">
@import './styles/CategoryPanel.scss';
</style>
