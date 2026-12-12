<script setup lang="ts">
import { getHomeGoodsGuessLikeAPI } from '@/api/home/home'
import type { PageParams } from '@/types/common/global'
import type { GuessItem } from '@/types/home/home'
import { getImageUrl } from '@/utils/image'
import { onMounted, ref } from 'vue'

// 分页参数
const pageParams: Required<PageParams> = {
  page: 1,
  pageSize: 10
}
// 猜你喜欢的列表
const guessList = ref<GuessItem[]>([])
// 已结束标记
const finish = ref(false)
// 请求锁，防止重复请求
const loading = ref(false)
// 获取猜你喜欢数据
const getHomeGoodsGuessLikeData = async () => {
  // 防止重复请求
  if (loading.value || finish.value) {
    return
  }

  // 设置请求锁
  try {
    const res = await getHomeGoodsGuessLikeAPI(pageParams)

    // 检查是否没有数据
    if (!res.result.items || res.result.items.length === 0) {
      finish.value = true
      uni.showToast({ icon: 'none', title: '没有更多数据~' })
      return
    }

    // 数组追加（去重处理）
    const newItems = res.result.items.filter(
      newItem =>
        !guessList.value.some(existingItem => existingItem.id === newItem.id)
    )

    guessList.value.push(...newItems)

    // 分页条件判断
    if (pageParams.page >= res.result.pages) {
      finish.value = true
    } else {
      // 页码累加（在下次请求前）
      pageParams.page++
    }
  } catch (error: any) {
    // 页面卸载取消请求，不提示
    if (error?.__aborted) return
    console.error('获取猜你喜欢数据失败:', error)
    uni.showToast({ icon: 'none', title: '加载失败' })
  } finally {
    // 释放请求锁
    loading.value = false
  }
}
// 重置数据
const resetData = () => {
  pageParams.page = 1
  guessList.value = []
  finish.value = false
}
// 组件挂载完毕
onMounted(() => {
  getHomeGoodsGuessLikeData()
})
// 暴露方法
defineExpose({
  resetData,
  getMore: getHomeGoodsGuessLikeData
})
</script>

<template>
  <!-- 猜你喜欢 -->
  <view class="caption">
    <text class="text">猜你喜欢</text>
  </view>
  <view class="guess">
    <navigator
      class="guess-item"
      v-for="item in guessList"
      :key="item.id"
      :url="`/pages/goods/goods?id=${item.id}`"
    >
      <image
        class="image"
        mode="aspectFill"
        lazy-load
        :src="getImageUrl(item.picture, 304)"
      ></image>
      <view class="name"> {{ item.name }} </view>
      <view class="price">
        <text class="small">¥</text>
        <text>{{ item.price }}</text>
      </view>
    </navigator>
  </view>
  <view class="loading-text">
    {{ finish ? '没有更多数据~' : '正在加载...' }}
  </view>
</template>

<style lang="scss">
:host {
  display: block;
}
/* 分类标题 */
.caption {
  display: flex;
  justify-content: center;
  line-height: 1;
  padding: 36rpx 0 40rpx;
  font-size: 32rpx;
  color: #262626;
  .text {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 28rpx 0 30rpx;

    &::before,
    &::after {
      content: '';
      width: 20rpx;
      height: 20rpx;
      background-image: url(@/static/images/bubble.png);
      background-size: contain;
      margin: 0 10rpx;
    }
  }
}

/* 猜你喜欢 */
.guess {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0 20rpx;
  .guess-item {
    width: 345rpx;
    padding: 24rpx 20rpx 20rpx;
    margin-bottom: 20rpx;
    border-radius: 10rpx;
    overflow: hidden;
    background-color: #fff;
  }
  .image {
    width: 304rpx;
    height: 304rpx;
  }
  .name {
    height: 75rpx;
    margin: 10rpx 0;
    font-size: 26rpx;
    color: #262626;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .price {
    line-height: 1;
    padding-top: 4rpx;
    color: #cf4444;
    font-size: 26rpx;
  }
  .small {
    font-size: 80%;
  }
}
// 加载提示文字
.loading-text {
  text-align: center;
  font-size: 28rpx;
  color: #666;
  padding: 20rpx 0;
}
</style>
