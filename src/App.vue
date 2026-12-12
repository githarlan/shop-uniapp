<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'

// #ifdef H5
// H5 端把各页面标题拼成「页面名称 - 天天佳惠」
const lockH5Title = () => {
  const brand = '天天佳惠'
  const suffix = ` - ${brand}`
  const applySuffix = () => {
    const raw = document.title
    const base = raw.endsWith(suffix) ? raw.slice(0, -suffix.length) : raw
    const next = base && base !== brand ? `${base}${suffix}` : brand
    if (document.title !== next) document.title = next
  }
  applySuffix()
  const titleEl = document.querySelector('title')
  if (!titleEl) return
  new MutationObserver(applySuffix).observe(titleEl, {
    childList: true,
    characterData: true,
    subtree: true
  })
}
// #endif

onLaunch(() => {
  // #ifdef H5
  lockH5Title()
  // #endif
  console.log('App Launch')
})
onShow(() => {
  console.log('App Show')
})
onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
// 字体图标
@import '@/styles/fonts.scss';

view,
navigator,
input,
scroll-view {
  box-sizing: border-box;
}

button::after {
  border: none;
}

swiper,
scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

// 两行省略
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
