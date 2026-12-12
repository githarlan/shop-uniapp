<script setup lang="ts">
import {
  getHomeBannerAPI,
  getHomeCategoryAPI,
  getHomeHotAPI
} from '@/api/home/home'

import type { BannerItem, CategoryItem, HotItem } from '@/types/home/home'

import type { XtxGuessInstance } from '@/types/components'
import CustomNavbar from './components/CustomNavbar.vue'
import CategoryPanel from './components/CategoryPanel.vue'
import PageSkeleton from './components/PageSkeleton.vue'
import HotPanel from './components/HotPanel.vue'
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { getSearchAPI } from '@/api/search/search'
import { useRequestAbort } from '@/composables'

// 页面卸载时取消未完成的请求
useRequestAbort()

const bannerList = ref<BannerItem[]>([])
const categoryList = ref<CategoryItem[]>([])
const hotList = ref<HotItem[]>([])
const guessRef = ref<XtxGuessInstance>()

const getHomeBannerData = async () => {
  const res = await getHomeBannerAPI()
  bannerList.value = res.result
}

const getHomeCategoryData = async () => {
  const res = await getHomeCategoryAPI()
  res.result.map(item => {
    item.name = item.name.replace('锦鲤', '美食')
  })
  categoryList.value = res.result
}

const getHomeHotData = async () => {
  const res = await getHomeHotAPI()
  hotList.value = res.result
}

// 滚动触底事件
const onScrolltolower = () => {
  guessRef.value?.getMore()
}

// 下拉刷新状态
const isTriggered = ref(false)

// 自定义下拉刷新被触发
const onRefresherrefresh = async () => {
  // 开启动画
  isTriggered.value = true
  // 重置猜你喜欢组件数据
  guessRef.value?.resetData() // 加载数据
  await Promise.all([
    getHomeBannerData(),
    getHomeCategoryData(),
    getHomeHotData()
  ]) // 关闭动画
  isTriggered.value = false
}

const isLoading = ref(false)
const getSearchData = async () => {
  const res = await getSearchAPI({
    page: 1,
    pageSize: 10
  })
}

onLoad(async () => {
  isLoading.value = true
  try {
    await Promise.all([
      getHomeBannerData(),
      getHomeCategoryData(),
      getHomeHotData()
    ])
  } catch (error: any) {
    // 页面卸载时会取消请求，这里只忽略取消错误
    if (!error?.__aborted) console.error('首页数据加载失败:', error)
  } finally {
    isLoading.value = false
  }
  // getSearchData()
})
</script>

<template>
  <view class="page-container">
    <!-- 自定义导航栏 -->
    <CustomNavbar />
    <!-- 滚动区域 -->
    <scroll-view
      refresher-enabled
      @refresherrefresh="onRefresherrefresh"
      :refresher-triggered="isTriggered"
      @scrolltolower="onScrolltolower"
      class="scroll-view"
      scroll-y
    >
      <!-- 骨架屏 -->
      <PageSkeleton v-if="isLoading" />

      <template v-else>
        <!-- 轮播图 -->
        <XtxSwiper :list="bannerList" />
        <!-- 分类导航 -->
        <CategoryPanel :list="categoryList" />
        <!-- 热门推荐 -->
        <HotPanel :list="hotList" />
        <!-- 猜你喜欢 -->
        <XtxGuess ref="guessRef" />
      </template>
    </scroll-view>
  </view>
</template>

<style lang="scss">
page {
  background-color: #f7f7f7;
  height: 100vh;
  overflow: hidden;
}

.page-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.scroll-view {
  flex: 1;
  overflow: auto;
}
</style>
