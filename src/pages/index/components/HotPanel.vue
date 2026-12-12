<script setup lang="ts">
import type { HotItem } from '@/types/home/home'
import { getImageUrl } from '@/utils/image'

// 定义 props 接收数据
defineProps<{
  list: HotItem[]
}>()
</script>

<template>
  <!-- 推荐专区 -->
  <view class="panel hot">
    <view class="item" v-for="item in list" :key="item.id">
      <view class="title">
        <text class="title-text">{{ item.title }}</text>
        <text class="title-desc">{{ item.alt }}</text>
      </view>
      <navigator
        hover-class="none"
        :url="`/pages/hot/hot?type=${item.type}`"
        class="cards"
      >
        <image
          v-for="src in item.pictures"
          :key="src"
          class="image"
          mode="aspectFit"
          lazy-load
          :src="getImageUrl(src, 150)"
        ></image>
      </navigator>
    </view>
  </view>
</template>

<style lang="scss">
@import './styles/HotPanel.scss';
</style>
