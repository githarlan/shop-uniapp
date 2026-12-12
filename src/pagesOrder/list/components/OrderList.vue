<script setup lang="ts">
import { OrderState } from '@/api/order/constants'
import { orderStateList } from '@/api/order/constants'
import {
  getMemberOrderAPI,
  putMemberOrderReceiptByIdAPI,
  deleteMemberOrderAPI
} from '@/api/order/order'
import type { OrderItem } from '@/types/order/order'
import type { OrderListParams } from '@/types/order/order'
import { onMounted, ref } from 'vue'
import { getPayMockAPI, getPayWxPayMiniPayAPI } from '@/api/pay/pay'
import { getImageUrl } from '@/utils/image'

// 获取屏幕边界到安全区域距离
const { safeAreaInsets } = uni.getSystemInfoSync()

// 定义 porps
const props = defineProps<{
  orderState: number
}>()

// 请求参数
const queryParams = ref<OrderListParams>({
  page: 1,
  pageSize: 5,
  orderState: props.orderState
})

// 获取订单列表
const orderList = ref<OrderItem[]>([])
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)
const updated = ref(false)

// 获取订单列表数据
const getMemberOrderData = async () => {
  try {
    loading.value = true
    const res = await getMemberOrderAPI(queryParams.value)

    if (refreshing.value) {
      // 下拉刷新：清空数据，重新加载
      orderList.value = res.result.items
      refreshing.value = false
    } else if (updated.value) {
      // 数据更新：刷新当前页数据
      queryParams.value.page = 1
      orderList.value = res.result.items
      updated.value = false
    } else {
      // 上拉加载更多：追加数据
      orderList.value = [...orderList.value, ...res.result.items]
    }

    // 判断是否还有更多数据
    finished.value = res.result.items.length < queryParams.value.pageSize
  } catch (error: any) {
    if (error?.__aborted) return
    console.error('获取订单列表失败:', error)
    uni.showToast({ title: '获取订单列表失败', icon: 'none' })
  } finally {
    loading.value = false
  }
}

// 确认收货
const onOrderConfirm = async (orderId: string) => {
  // 二次确认弹窗
  uni.showModal({
    content: '为保障您的权益，请收到货并确认无误后，再确认收货',
    success: async success => {
      if (success.confirm) {
        const res = await putMemberOrderReceiptByIdAPI(orderId)
        // 静默更新数据，不显示刷新动画
        updated.value = true
        getMemberOrderData()
      }
    }
  })
}
// 删除订单
const onOrderDelete = async (orderId: string) => {
  // 二次确认弹窗
  uni.showModal({
    content: '确认删除该订单吗？',
    success: async success => {
      if (success.confirm) {
        const res = await deleteMemberOrderAPI({ ids: [orderId] })
        updated.value = true
        getMemberOrderData()
      }
    }
  })
}

// 订单支付
const onOrderPay = async (orderId: string) => {
  // #ifdef MP-WEIXIN
  // 通过环境变量区分开发环境
  if (import.meta.env.DEV) {
    // 开发环境：模拟支付，修改订单状态为已支付
    await getPayMockAPI({ orderId })
  } else {
    // 生产环境：获取支付参数 + 发起微信支付
    const res = await getPayWxPayMiniPayAPI({ orderId })
    await wx.requestPayment(res.result)
  }
  // #endif

  // 关闭当前页，再跳转支付结果页
  uni.redirectTo({ url: `/pagesOrder/payment/payment?id=${orderId}` })
}

// 上拉加载更多
const onLoadMore = () => {
  if (loading.value || finished.value) return
  queryParams.value.page++
  getMemberOrderData()
}

// 下拉刷新
const onRefresh = () => {
  if (loading.value) return
  refreshing.value = true
  queryParams.value.page = 1
  getMemberOrderData()
}

onMounted(() => {
  getMemberOrderData()
})
</script>

<template>
  <scroll-view
    scroll-y
    class="orders"
    refresher-enabled
    :refresher-triggered="refreshing"
    @refresherrefresh="onRefresh"
    @scrolltolower="onLoadMore"
  >
    <view class="card" v-for="order in orderList" :key="order.id">
      <!-- 订单信息 -->
      <view class="status">
        <text class="date">{{ order.createTime }}</text>
        <!-- 订单状态文字 -->
        <text>{{ orderStateList[order.orderState].text }}</text>
        <!-- 待评价/已完成/已取消 状态: 展示删除订单 -->
        <text
          v-if="order.orderState >= OrderState.DaiPingJia"
          class="icon-delete"
          @tap="onOrderDelete(order.id)"
        ></text>
      </view>
      <!-- 商品信息，点击商品跳转到订单详情，不是商品详情 -->
      <navigator
        v-for="item in order.skus"
        :key="item.id"
        class="goods"
        :url="`/pagesOrder/detail/detail?id=${order.id}`"
        hover-class="none"
      >
        <view class="cover">
          <image
            mode="aspectFit"
            lazy-load
            :src="getImageUrl(item.image, 160)"
          ></image>
        </view>
        <view class="meta">
          <view class="name ellipsis">{{ item.name }}</view>
          <view class="type">{{ item.attrsText }}</view>
        </view>
      </navigator>
      <!-- 支付信息 -->
      <view class="payment">
        <text class="quantity">共{{ order.totalNum }}件商品</text>
        <text>实付</text>
        <text class="amount">
          <text class="symbol">¥</text>{{ order.payMoney }}</text
        >
      </view>
      <!-- 订单操作按钮 -->
      <view class="action">
        <!-- 待付款状态：显示去支付按钮 -->
        <template v-if="order.orderState === OrderState.DaiFuKuan">
          <view class="button primary" @click="onOrderPay(order.id)"
            >去支付</view
          >
        </template>
        <template v-else>
          <navigator
            class="button secondary"
            :url="`/pagesOrder/create/create?orderId=${order.id}`"
            hover-class="none"
          >
            再次购买
          </navigator>
          <!-- 待收货状态: 展示确认收货 -->
          <view
            v-if="order.orderState === OrderState.DaiShouHuo"
            class="button primary"
            @click="onOrderConfirm(order.id)"
            >确认收货</view
          >
        </template>
      </view>
    </view>
    <!-- 底部提示文字 -->
    <view
      class="loading-text"
      :style="{ paddingBottom: safeAreaInsets?.bottom + 'px' }"
    >
      {{
        loading ? '正在加载...' : finished ? '没有更多数据~' : '上拉加载更多'
      }}
    </view>
  </scroll-view>
</template>
