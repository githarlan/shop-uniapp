<script setup lang="ts">
import CartMain from './components/CartMain.vue'
import { useRequestAbort } from '@/composables'

// 页面卸载时取消未完成的请求
useRequestAbort()
</script>

<template>
  <CartMain />
</template>

<style lang="scss">
page {
  height: 100%;
}
</style>
