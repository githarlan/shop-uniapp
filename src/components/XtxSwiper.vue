<script setup lang="ts">
import { ref } from 'vue'
import type { BannerItem } from '@/types/home/home'

const activeIndex = ref(0)

// 轮播图切换事件
const onSwiperChange: UniHelper.SwiperOnChange = event => {
  activeIndex.value = event.detail.current
}

// 图片加载错误处理
const onImageError = (e: any) => {
  console.log('图片加载失败:', e.detail)
}

// 图片加载成功
const onImageLoad = (e: any) => {
  console.log('图片加载成功')
}

// 获取安全的图片URL（HTTP自动转HTTPS）
const getSafeImageUrl = (url: string) => {
  // if (url.startsWith('http://')) {
  //   return url.replace('http://', 'https://')
  // }
  return url
}

defineProps<{
  list: BannerItem[]
}>()
</script>

<template>
  <view class="carousel">
    <swiper
      :circular="true"
      :autoplay="false"
      :interval="3000"
      @change="onSwiperChange"
    >
      <swiper-item v-for="item in list" :key="item.id">
        <navigator
          url="/pages/index/index"
          hover-class="none"
          class="navigator"
        >
          <image
            mode="aspectFill"
            class="image"
            :src="getSafeImageUrl(item.imgUrl)"
            @error="onImageError"
            @load="onImageLoad"
          ></image>
        </navigator>
      </swiper-item>
    </swiper>
    <!-- 指示点 -->
    <view class="indicator">
      <text
        v-for="(item, index) in list.length"
        :key="index"
        class="dot"
        :class="{ active: index === activeIndex }"
      ></text>
    </view>
  </view>
</template>

<style lang="scss">
/* 轮播图 */
.carousel {
  height: 280rpx;
  position: relative;
  overflow: hidden;
  transform: translateY(0);
  background-color: #efefef;
  .indicator {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 16rpx;
    display: flex;
    justify-content: center;
    .dot {
      width: 30rpx;
      height: 6rpx;
      margin: 0 8rpx;
      border-radius: 6rpx;
      background-color: rgba(255, 255, 255, 0.4);
    }
    .active {
      background-color: #fff;
    }
  }
  .navigator,
  .image {
    width: 100%;
    height: 100%;
  }
}
</style>
