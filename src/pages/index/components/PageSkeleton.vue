<template name="skeleton">
  <view class="sk-container">
    <view is="components/XtxSwiper">
      <view class="carousel XtxSwiper--carousel">
        <swiper
          :circular="true"
          :interval="3000"
          :current="0"
          :autoplay="false"
        >
          <swiper-item
            style="
              position: absolute;
              width: 100%;
              height: 100%;
              transform: translate(0%, 0px) translateZ(0px);
            "
          >
            <navigator
              class="navigator XtxSwiper--navigator"
              hover-class="none"
            >
              <image
                class="image XtxSwiper--image sk-image"
                mode="aspectFill"
              ></image>
            </navigator>
          </swiper-item>
        </swiper>
        <view class="indicator XtxSwiper--indicator">
          <text class="dot XtxSwiper--dot active XtxSwiper--active"></text>
          <text class="dot XtxSwiper--dot"></text>
          <text class="dot XtxSwiper--dot"></text>
          <text class="dot XtxSwiper--dot"></text>
          <text class="dot XtxSwiper--dot"></text>
        </view>
      </view>
    </view>
    <view is="pages/index/components/CategoryPanel">
      <view class="category CategoryPanel--category">
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-890 sk-text"
            >居家</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-365 sk-text"
            >锦鲤</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-453 sk-text"
            >服饰</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-597 sk-text"
            >母婴</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-523 sk-text"
            >个护</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-382 sk-text"
            >严选</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-998 sk-text"
            >数码</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-263 sk-text"
            >运动</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-168 sk-text"
            >杂项</text
          >
        </navigator>
        <navigator
          class="category-item CategoryPanel--category-item"
          hover-class="none"
        >
          <image class="icon CategoryPanel--icon sk-image"></image>
          <text
            class="text CategoryPanel--text sk-transparent sk-text-14-2857-109 sk-text"
            >品牌</text
          >
        </navigator>
      </view>
    </view>
    <view is="pages/index/components/HotPanel">
      <view class="panel HotPanel--panel hot HotPanel--hot">
        <view class="item HotPanel--item">
          <view class="title HotPanel--title">
            <text
              class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-226 sk-text"
              >特惠推荐</text
            >
            <text
              class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-567 sk-text"
              >精选全攻略</text
            >
          </view>
          <navigator class="cards HotPanel--cards" hover-class="none">
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
          </navigator>
        </view>
        <view class="item HotPanel--item">
          <view class="title HotPanel--title">
            <text
              class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-277 sk-text"
              >特惠推荐</text
            >
            <text
              class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-488 sk-text"
              >精选全攻略</text
            >
          </view>
          <navigator class="cards HotPanel--cards" hover-class="none">
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
          </navigator>
        </view>
        <view class="item HotPanel--item">
          <view class="title HotPanel--title">
            <text
              class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-84 sk-text"
              >特惠推荐</text
            >
            <text
              class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-136 sk-text"
              >精选全攻略</text
            >
          </view>
          <navigator class="cards HotPanel--cards" hover-class="none">
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
          </navigator>
        </view>
        <view class="item HotPanel--item">
          <view class="title HotPanel--title">
            <text
              class="title-text HotPanel--title-text sk-transparent sk-text-14-2857-827 sk-text"
              >特惠推荐</text
            >
            <text
              class="title-desc HotPanel--title-desc sk-transparent sk-text-14-2857-247 sk-text"
              >精选全攻略</text
            >
          </view>
          <navigator class="cards HotPanel--cards" hover-class="none">
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
            <image
              class="image HotPanel--image sk-image"
              mode="aspectFit"
            ></image>
          </navigator>
        </view>
      </view>
    </view>
  </view>
</template>
