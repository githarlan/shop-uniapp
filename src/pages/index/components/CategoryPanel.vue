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
  console.log('=== 点击分类事件开始 ===')
  console.log('点击分类:', item.name, 'ID:', item.id)

  // 使用存储方式，确保分类ID能被正确传递
  uni.setStorageSync('selectedCategoryId', item.id)
  console.log('存储分类ID:', item.id)

  uni.switchTab({
    url: '/pages/category/category'
  })

  console.log('=== 点击分类事件结束 ===')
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
