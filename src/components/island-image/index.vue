<template>
  <view class="island-image" :style="rootStyle">
    <image
      class="island-image__inner"
      :class="{ 'island-image__inner--visible': imageVisible }"
      :src="props.src || ''"
      :mode="props.mode"
      :lazy-load="props.lazyLoad"
      @load="handleImageLoad"
      @error="handleImageError"
      @tap="handlePreview"
    />
    <view v-if="showErrorSlot" class="island-image__error">
      <slot name="error"></slot>
    </view>
    <view
      class="island-image__mask"
      :class="{
        'island-image__mask--fade': phase !== 'loading',
        'island-image__mask--hidden': phase === 'done' || phase === 'error',
      }"
    ></view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'IslandImage',
})
</script>

<script lang="ts" setup>
import type { CommonEvent, ImageProps } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { computed, onBeforeUnmount, ref, useSlots, watch } from 'vue'

/**
 * 组件状态：
 * loading 图片尚未加载完成，遮罩完整展示
 * fade   图片已加载，图片淡入、遮罩缓慢淡出
 * done   过渡结束，隐藏遮罩并停止扫光，保持节点结构稳定
 * error  加载失败，隐藏遮罩，展示错误插槽（未提供时展示原生破图）
 */
type ImagePhase = 'loading' | 'fade' | 'done' | 'error'

type FadeTarget = 'done' | 'error'

const props = withDefaults(
  defineProps<{
    /** 图片地址 */
    src?: string
    /** 宽度：数字按 rpx，字符串原样输出（如 '100%'、'320rpx'） */
    width?: number | string
    /** 高度：数字按 rpx，字符串原样输出 */
    height?: number | string
    /** 宽高快捷尺寸（rpx），width / height 优先 */
    size?: number
    /** 圆角：数字按 rpx，字符串原样输出（如 '50%'） */
    radius?: number | string
    /** 图片裁剪、缩放模式 */
    mode?: keyof ImageProps.Mode
    /** 点击图片时是否预览大图 */
    preview?: boolean
    /** 懒加载 */
    lazyLoad?: boolean
    /** 遮罩最短展示时间（ms），避免缓存图瞬间加载导致闪烁 */
    minDuration?: number
    /** 图片淡入与遮罩淡出时长（ms） */
    duration?: number
    /** 加载遮罩底色 */
    maskColor?: string
  }>(),
  {
    radius: 0,
    mode: 'widthFix',
    preview: false,
    lazyLoad: true,
    minDuration: 300,
    duration: 600,
    maskColor: '#F2F3F5',
  },
)

const emit = defineEmits<{
  (event: 'load', detail: CommonEvent['detail']): void
  (event: 'error', detail: CommonEvent['detail']): void
}>()

const slots = useSlots()

const phase = ref<ImagePhase>('loading')
const fadeTarget = ref<FadeTarget>('done')
let loadStartAt = Date.now()
let waitTimer: ReturnType<typeof setTimeout> | undefined
let settleTimer: ReturnType<typeof setTimeout> | undefined

/** 遮罩淡出比图片淡入更慢一点，形成“缓缓退去”的层次感 */
const maskFadeDuration = computed(() => Math.round(props.duration * 1.25))

function toSize(value: number | string | undefined, fallback: number | undefined): string {
  if (typeof value === 'string') return value
  if (typeof value === 'number' && value > 0) return `${value}rpx`
  if (typeof fallback === 'number' && fallback > 0) return `${fallback}rpx`
  return 'auto'
}

const rootStyle = computed(() => {
  const heightValue = toSize(props.height, props.size)
  const widthValue = toSize(props.width, props.size)

  return {
    width: widthValue,
    height: heightValue,
    borderRadius: typeof props.radius === 'string' ? props.radius : `${props.radius}rpx`,
    '--island-image-height': heightValue,
    '--island-image-fade': `${props.duration}ms`,
    '--island-image-mask-fade': `${maskFadeDuration.value}ms`,
    '--island-image-mask-color': props.maskColor,
  }
})

const hasErrorSlot = computed(() => Boolean(slots.error))

const imageVisible = computed(() => {
  if (phase.value === 'done') return true
  if (phase.value === 'fade') return fadeTarget.value === 'done' || !hasErrorSlot.value
  if (phase.value === 'error') return !hasErrorSlot.value
  return false
})

const showErrorSlot = computed(
  () =>
    hasErrorSlot.value &&
    (phase.value === 'error' || (phase.value === 'fade' && fadeTarget.value === 'error')),
)

watch(
  () => props.src,
  () => {
    clearTimers()
    phase.value = 'loading'
    loadStartAt = Date.now()
  },
)

function clearTimers() {
  if (waitTimer !== undefined) {
    clearTimeout(waitTimer)
    waitTimer = undefined
  }
  if (settleTimer !== undefined) {
    clearTimeout(settleTimer)
    settleTimer = undefined
  }
}

onBeforeUnmount(clearTimers)

/**
 * 图片加载完成后不立即淡出：
 * 先把遮罩展示满 minDuration，再开始过渡，避免缓存图“一闪而过”。
 */
function scheduleFade(target: FadeTarget) {
  if (phase.value !== 'loading') return

  const elapsed = Date.now() - loadStartAt
  const waitTime = Math.max(props.minDuration - elapsed, 0)

  if (waitTimer !== undefined) {
    clearTimeout(waitTimer)
    waitTimer = undefined
  }

  if (waitTime > 0) {
    waitTimer = setTimeout(() => {
      waitTimer = undefined
      beginFade(target)
    }, waitTime)
  } else {
    beginFade(target)
  }
}

function beginFade(target: FadeTarget) {
  fadeTarget.value = target
  phase.value = 'fade'

  if (settleTimer !== undefined) clearTimeout(settleTimer)
  settleTimer = setTimeout(() => {
    settleTimer = undefined
    phase.value = target
  }, maskFadeDuration.value + 80)
}

const handleImageLoad = (event: Event) => {
  emit('load', ((event as unknown) as CommonEvent).detail)
  scheduleFade('done')
}

const handleImageError = (event: Event) => {
  const detail = ((event as unknown) as CommonEvent).detail

  emit('error', detail)
  scheduleFade('error')

  if (detail?.errMsg) {
    console.warn(detail.errMsg)
  }
}

const handlePreview = () => {
  if (!props.src || !props.preview) return

  Taro.previewImage({
    current: props.src,
    urls: [props.src],
  })
}
</script>
