<template>
  <view v-if="displayVisible" class="island-page-loading" :style="wrapperStyle">
    <view class="island-page-loading__inner" :style="props.contentStyle">
      <island-lottie :size="props.size" :duration="props.duration" :loop="props.loop" />
      <slot></slot>
    </view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandPageLoading' })
</script>

<script setup lang="ts">
import IslandLottie from '../island-lottie'

import Taro from '@tarojs/taro'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

type LoadTask = Promise<unknown> | (() => Promise<unknown>)

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    visible?: boolean
    auto?: boolean
    tasks?: (Promise<unknown> | (() => Promise<unknown>))[]
    images?: string[]
    size?: number | string
    duration?: number
    loop?: boolean
    zIndex?: number
    background?: string
    minDuration?: number
    contentStyle?: Record<string, any>
  }>(),
  {
    modelValue: undefined,
    visible: undefined,
    auto: true,
    tasks: () => [],
    images: () => [],
    size: 500,
    duration: 1800,
    loop: true,
    zIndex: 9999,
    background: '#fff',
    minDuration: 300,
    contentStyle: () => ({}),
  }
)

const emit = defineEmits<{
  (event: 'update:modelValue', visible: boolean): void
  (event: 'update:visible', visible: boolean): void
  (event: 'finish'): void
  (event: 'error', error: unknown): void
}>()

const innerVisible = ref(props.auto)
let loadVersion = 0

const displayVisible = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue
  if (props.visible !== undefined) return props.visible
  return innerVisible.value
})

const wrapperStyle = computed(() => ({
  zIndex: props.zIndex,
  background: props.background,
}))

function settleTask(task: LoadTask) {
  try {
    const result = typeof task === 'function' ? task() : task
    return Promise.resolve(result).catch((error) => {
      emit('error', error)
    })
  } catch (error) {
    emit('error', error)
    return Promise.resolve()
  }
}

function preloadImage(src: string) {
  if (!src) return Promise.resolve()

  return Taro.getImageInfo({ src }).catch((error) => {
    emit('error', error)
  })
}

function hideLoading() {
  loadVersion++
  innerVisible.value = false
  emit('update:modelValue', false)
  emit('update:visible', false)
  emit('finish')
}

async function waitPageReady() {
  const currentVersion = ++loadVersion
  if (!props.auto) {
    innerVisible.value = false
    return
  }
  const startAt = Date.now()
  innerVisible.value = true
  emit('update:modelValue', true)
  emit('update:visible', true)

  const tasks = props.tasks.map(settleTask)
  const images = props.images.filter(Boolean).map(preloadImage)
  await Promise.all(tasks.concat(images))

  const elapsed = Date.now() - startAt
  const restTime = Math.max(props.minDuration - elapsed, 0)

  if (restTime > 0) {
    await new Promise((resolve) => setTimeout(resolve, restTime))
  }

  if (currentVersion === loadVersion) {
    hideLoading()
  }
}

onMounted(() => {
  waitPageReady()
})

watch(
  () => [props.tasks, props.images, props.auto],
  () => {
    waitPageReady()
  },
  { deep: true }
)

onBeforeUnmount(() => {
  loadVersion++
})

defineExpose({
  reload: waitPageReady,
  show: () => {
    loadVersion++
    innerVisible.value = true
    emit('update:modelValue', true)
    emit('update:visible', true)
  },
  hide: hideLoading,
})
</script>
