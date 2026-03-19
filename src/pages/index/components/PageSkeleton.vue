<template name="skeleton">
  <view class="sk-container">
    <!-- 轮播图骨架屏 -->
    <view class="carousel">
      <swiper :circular="true" :interval="3000" :current="0" :autoplay="false">
        <swiper-item>
          <navigator class="navigator" hover-class="none">
            <image class="image sk-image" mode="aspectFill"></image>
          </navigator>
        </swiper-item>
      </swiper>
      <view class="indicator">
        <text class="dot active"></text>
        <text class="dot"></text>
        <text class="dot"></text>
        <text class="dot"></text>
        <text class="dot"></text>
      </view>
    </view>

    <!-- 分类导航骨架屏 -->
    <view class="category">
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">居家</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">锦鲤</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">服饰</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">母婴</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">个护</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">严选</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">数码</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">运动</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">杂项</text>
      </navigator>
      <navigator class="category-item" hover-class="none">
        <image class="icon sk-image"></image>
        <text class="text sk-transparent sk-text">品牌</text>
      </navigator>
    </view>

    <!-- 热门推荐骨架屏 -->
    <view class="panel hot">
      <view class="item">
        <view class="title">
          <text class="title-text sk-transparent sk-text">特惠推荐</text>
          <text class="title-desc sk-transparent sk-text">精选全攻略</text>
        </view>
        <navigator class="cards" hover-class="none">
          <image class="image sk-image" mode="aspectFit"></image>
          <image class="image sk-image" mode="aspectFit"></image>
        </navigator>
      </view>
      <view class="item">
        <view class="title">
          <text class="title-text sk-transparent sk-text">特惠推荐</text>
          <text class="title-desc sk-transparent sk-text">精选全攻略</text>
        </view>
        <navigator class="cards" hover-class="none">
          <image class="image sk-image" mode="aspectFit"></image>
          <image class="image sk-image" mode="aspectFit"></image>
        </navigator>
      </view>
      <view class="item">
        <view class="title">
          <text class="title-text sk-transparent sk-text">特惠推荐</text>
          <text class="title-desc sk-transparent sk-text">精选全攻略</text>
        </view>
        <navigator class="cards" hover-class="none">
          <image class="image sk-image" mode="aspectFit"></image>
          <image class="image sk-image" mode="aspectFit"></image>
        </navigator>
      </view>
      <view class="item">
        <view class="title">
          <text class="title-text sk-transparent sk-text">特惠推荐</text>
          <text class="title-desc sk-transparent sk-text">精选全攻略</text>
        </view>
        <navigator class="cards" hover-class="none">
          <image class="image sk-image" mode="aspectFit"></image>
          <image class="image sk-image" mode="aspectFit"></image>
        </navigator>
      </view>
    </view>
  </view>
</template>

<style lang="scss">
.sk-container {
  width: 100%;
}

@import '@/components/styles/XtxSwiper.scss';
@import './styles/CategoryPanel.scss';
@import './styles/HotPanel.scss';

/* 骨架屏样式 */
.sk-image {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: sk-loading 1.5s infinite;
}

.sk-transparent {
  position: relative;
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: sk-loading 1.5s infinite;
  }
}

.sk-text {
  position: relative;
  z-index: 1;
  color: transparent !important;
}

@keyframes sk-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
