<script setup lang="ts">
import { getMemberAddressAPI } from '@/api/address/address'
import { useAddressStore } from '@/stores/modules/address'
import type { AddressItem } from '@/types/address/address'
import { onMounted, ref } from 'vue'

// 定义事件
const emit = defineEmits<{
  (event: 'close'): void
  (event: 'select', address: AddressItem): void
}>()

// 地址列表
const addressList = ref<AddressItem[]>([])
const loading = ref(true)

// 获取地址数据
const getAddressList = async () => {
  try {
    loading.value = true
    const res = await getMemberAddressAPI()
    addressList.value = res.result
  } catch (error) {
    console.error('获取地址列表失败:', error)
  } finally {
    loading.value = false
  }
}

// 选择地址
const onSelectAddress = (address: AddressItem) => {
  // 更新选中的地址
  const addressStore = useAddressStore()
  addressStore.changeSelectedAddress(address)
  // 关闭弹窗
  emit('close')
}

// 跳转到地址管理页面
const goToAddressManage = () => {
  // 关闭当前弹窗
  emit('close')
  // 跳转到地址管理页面
  uni.navigateTo({
    url: '/pagesMember/address/address'
  })
}

// 判断是否为当前选中的地址
const isSelectedAddress = (address: AddressItem) => {
  const addressStore = useAddressStore()
  const selectedAddress = addressStore.selectedAddress

  // 如果有选中的地址，比较ID；否则使用默认地址
  if (selectedAddress) {
    return selectedAddress.id === address.id
  }

  // 如果没有选中的地址，使用默认地址
  return address.isDefault
}

// 组件挂载时获取地址数据
onMounted(() => {
  getAddressList()
})
</script>

<template>
  <view class="address-panel">
    <!-- 关闭按钮 -->
    <text class="close icon-close" @tap="emit('close')"></text>
    <!-- 标题 -->
    <view class="title">配送至</view>
    <!-- 加载状态 -->
    <view v-if="loading" class="loading">正在加载地址...</view>
    <!-- 内容 -->
    <view v-else-if="addressList.length > 0" class="content">
      <view
        class="item"
        v-for="item in addressList"
        :key="item.id"
        @tap="onSelectAddress(item)"
      >
        <view class="user">{{ item.receiver }} {{ item.contact }}</view>
        <view class="address">{{ item.fullLocation }} {{ item.address }}</view>
        <text
          class="icon"
          :class="isSelectedAddress(item) ? 'icon-checked' : 'icon-ring'"
        ></text>
      </view>
    </view>
    <!-- 空状态 -->
    <view v-else class="empty">
      <text>暂无收货地址</text>
    </view>
    <view class="footer">
      <view class="button primary" @tap="goToAddressManage"> 管理地址 </view>
    </view>
  </view>
</template>

<style lang="scss">
.address-panel {
  padding: 0 30rpx;
  border-radius: 10rpx 10rpx 0 0;
  position: relative;
  background-color: #fff;
}

.title {
  line-height: 1;
  padding: 40rpx 0;
  text-align: center;
  font-size: 32rpx;
  font-weight: normal;
  border-bottom: 1rpx solid #ddd;
  color: #444;
}

.loading {
  padding: 40rpx;
  text-align: center;
  font-size: 28rpx;
  color: #999;
}

.empty {
  padding: 60rpx;
  text-align: center;
  font-size: 28rpx;
  color: #999;
}

.close {
  position: absolute;
  right: 24rpx;
  top: 24rpx;
}

.content {
  min-height: 300rpx;
  max-height: 540rpx;
  overflow: auto;
  padding: 20rpx;
  .item {
    padding: 30rpx 50rpx 30rpx 60rpx;
    background-size: 40rpx;
    background-repeat: no-repeat;
    background-position: 0 center;
    background-image: url(https://pcapi-xiaotuxian-front-devtest.itheima.net/miniapp/images/locate.png);
    position: relative;
  }
  .icon {
    color: #999;
    font-size: 40rpx;
    transform: translateY(-50%);
    position: absolute;
    top: 50%;
    right: 0;
  }
  .icon-checked {
    color: #27ba9b;
  }
  .icon-ring {
    color: #444;
  }
  .user {
    font-size: 28rpx;
    color: #444;
    font-weight: 500;
  }
  .address {
    font-size: 26rpx;
    color: #666;
  }
}

.footer {
  display: flex;
  justify-content: space-between;
  padding: 20rpx 0 40rpx;
  font-size: 28rpx;
  color: #444;

  .button {
    flex: 1;
    height: 72rpx;
    text-align: center;
    line-height: 72rpx;
    margin: 0 20rpx;
    color: #fff;
    border-radius: 72rpx;
  }

  .primary {
    color: #fff;
    background-color: #27ba9b;
  }

  .secondary {
    background-color: #ffa868;
  }
}
</style>
