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

/* 热门推荐 */
.hot {
  display: flex;
  flex-wrap: wrap;
  min-height: 508rpx;
  margin: 20rpx 20rpx 0;
  border-radius: 10rpx;
  background-color: #fff;

  .title {
    display: flex;
    align-items: center;
    padding: 24rpx 24rpx 0;
    font-size: 32rpx;
    color: #262626;
    position: relative;
    .title-desc {
      font-size: 24rpx;
      color: #7f7f7f;
      margin-left: 18rpx;
    }
  }

  .item {
    display: flex;
    flex-direction: column;
    width: 50%;
    height: 254rpx;
    border-right: 1rpx solid #eee;
    border-top: 1rpx solid #eee;
    .title {
      justify-content: start;
    }
    &:nth-child(2n) {
      border-right: 0 none;
    }
    &:nth-child(-n + 2) {
      border-top: 0 none;
    }
    .image {
      width: 150rpx;
      height: 150rpx;
    }
  }
  .cards {
    flex: 1;
    padding: 15rpx 20rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}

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
