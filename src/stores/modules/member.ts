import type { LoginResult } from '@/types/member/member'
import { defineStore } from 'pinia'
import { ref } from 'vue'

// 定义 Store
export const useMemberStore = defineStore(
  'member',
  () => {
    // 会员信息
    const profile = ref<LoginResult>()

    // 保存会员信息，登录时使用
    const setProfile = (val: LoginResult) => {
      // 检查是否有本地存储的头像，如果有则使用本地头像覆盖
      if (val.id) {
        const localAvatar = uni.getStorageSync(`user_avatar_${val.id}`)
        if (localAvatar) {
          val.avatar = localAvatar
        }
      }

      profile.value = val
    }

    // 清理会员信息，退出时使用
    const clearProfile = () => {
      profile.value = undefined
    }

    // 获取用户头像
    const getUserAvatar = () => {
      // 首先检查store中是否有最新的头像
      if (profile.value?.avatar) {
        return profile.value.avatar
      }

      // 然后检查是否有用户ID对应的本地头像
      if (profile.value?.id) {
        const localAvatar = uni.getStorageSync(
          `user_avatar_${profile.value.id}`
        )
        if (localAvatar) {
          return localAvatar
        }
      }

      // 最后返回undefined（显示默认头像）
      return profile.value?.avatar
    }

    // 记得 return
    return { profile, setProfile, clearProfile, getUserAvatar }
  },
  {
    // 小程序端配置
    persist: {
      storage: {
        getItem(key) {
          return uni.getStorageSync(key)
        },
        setItem(key, value) {
          uni.setStorageSync(key, value)
        }
      }
    }
  }
)
