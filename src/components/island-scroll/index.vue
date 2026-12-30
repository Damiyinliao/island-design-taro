<template>
  <view class="island-scroll" :style="rootStyle">
    <scroll-view
      class="island-scroll__scroll"
      :upper-threshold="0"
      :lower-threshold="50"
      :scroll-y="true"
      :scroll-top="scrollState.offsetTop"
      :scroll-with-animation="true"
      @scrolltolower="handleLoad"
      @scrolltoupper="upper"
    >
      <slot></slot>
      <view class="island-scroll__more">
        <island-text
          v-show="!done && !props.loading"
          :size="20"
          color="#ACACAC"
          text="点击加载更多"
          @tap="handleLoad"
        />
        <view v-show="props.loading" class="island-scroll__loading">
          <view class="island-scroll__spinner"></view>
          <island-text :size="20" color="#ACACAC">加载中···</island-text>
        </view>
      </view>
      <view class="island-scroll__placeholder" v-if="props.placeholder"></view>
    </scroll-view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandScroll' })
</script>

<script setup lang="ts">
import { toCssSize } from '../../utils/size'

import IslandText from '../island-text'

import { computed, onBeforeUnmount, nextTick, reactive, watch } from 'vue'

const emit = defineEmits(['refresh', 'load'])
const props = withDefaults(
  defineProps<{
    resetKey?: string | number
    loading: boolean
    dataTotal?: number
    dataLen?: number
    tabbarHeight?: number | string
    height?: number | string
    placeholder?: boolean
    background?: string
    padding?: number | string
    loadDone?: boolean
  }>(),
  {
    height: 600,
    placeholder: true,
    tabbarHeight: 0,
    loadDone: undefined,
    padding: '0',
  }
)

const scrollState = reactive({
  offsetTop: 0,
})
const loadState = reactive({
  pending: false,
})

let scrollTopResetTimer: ReturnType<typeof setTimeout> | null = null
const done = computed(
  () =>
    props.loadDone ?? (props.dataTotal !== undefined && props.dataLen !== undefined && props.dataLen >= props.dataTotal)
)
onBeforeUnmount(() => {
  if (scrollTopResetTimer) clearTimeout(scrollTopResetTimer)
})
defineExpose({ scrollToTop })
const rootStyle = computed(() => ({
  padding: toCssSize(props.padding),
  background: props.background,
  '--island-scroll-height': toCssSize(props.height),
  '--bottom-tabbar-height': toCssSize(props.tabbarHeight),
}))
// resetKey改变，代表已经切换了数据源，那么就滑动到顶部
watch(
  () => props.resetKey,
  (val, oldVal) => {
    if (val === undefined) return
    if (val !== oldVal) scrollToTop()
  }
)

/** 根据传进来dataTotal来判断是否切换数据源了 是否需要返回顶部 */
watch(
  () => props.dataTotal,
  (val, oldVal) => {
    if (props.resetKey !== undefined) return
    if (val !== oldVal) scrollToTop()
  }
)

watch(
  () => props.loading,
  (val) => {
    if (!val) {
      loadState.pending = false
    }
  }
)

// 滑动到顶部
function scrollToTop() {
  if (scrollTopResetTimer) {
    clearTimeout(scrollTopResetTimer)
  }
  scrollState.offsetTop = 0
  scrollTopResetTimer = setTimeout(() => {
    scrollState.offsetTop = -1 // 由于scrollTop只能设置一次，所以设置一个临时的值以便下次改变触发滑动到顶部
    scrollTopResetTimer = null
  }, 200)
}
// 如果加载完成就释放掉加载锁
function releaseLoadLockIfIdle() {
  nextTick(() => {
    if (!props.loading) {
      loadState.pending = false
    }
  })
}

/** 触顶 */
function upper() {
  emit('refresh')
}
/** 触底或点击文字“点击加载更多”主动加载 */
function handleLoad() {
  if (props.loading || done.value || loadState.pending) return
  loadState.pending = true
  emit('load')
  releaseLoadLockIfIdle()
}
</script>
