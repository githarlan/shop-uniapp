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
  if (item.name === '品牌') {
    // 品牌分类点击事件处理
    uni.showToast({
      title: '暂无品牌相关物品，请查看其他分类',
      icon: 'none',
      duration: 2000
    })
    return
  }
  // 使用存储方式，确保分类ID能被正确传递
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
