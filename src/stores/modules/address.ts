import type { AddressItem } from '@/types/address/address'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAddressStore = defineStore('address', () => {
  // 从本地存储加载选中的地址
  const loadSelectedAddress = (): AddressItem | undefined => {
    try {
      const stored = uni.getStorageSync('selected_address')
      return stored ? JSON.parse(stored) : undefined
    } catch (error) {
      console.error('加载选中地址失败:', error)
      return undefined
    }
  }

  const selectedAddress = ref<AddressItem | undefined>(loadSelectedAddress())

  const changeSelectedAddress = (val: AddressItem) => {
    selectedAddress.value = val
    // 保存到本地存储
    try {
      uni.setStorageSync('selected_address', JSON.stringify(val))
    } catch (error) {
      console.error('保存选中地址失败:', error)
    }
  }

  // 清除选中的地址
  const clearSelectedAddress = () => {
    selectedAddress.value = undefined
    try {
      uni.removeStorageSync('selected_address')
    } catch (error) {
      console.error('清除选中地址失败:', error)
    }
  }

  return { selectedAddress, changeSelectedAddress, clearSelectedAddress }
})
