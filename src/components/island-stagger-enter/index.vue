<template>
  <view class="island-stagger-enter" :style="enterStyle">
    <slot></slot>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandStaggerEnter' })
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    index: number
    startIndex?: number
    delay?: number
    maxDelay?: number
    duration?: number
    offsetX?: string
    offsetY?: string
  }>(),
  {
    startIndex: 0,
    delay: 70,
    maxDelay: 700,
    duration: 420,
    offsetX: '80rpx',
    offsetY: '-8rpx',
  }
)

const enterStyle = computed(() => {
  const relativeIndex = Math.max(props.index - props.startIndex, 0)
  return {
    '--island-stagger-enter-duration': `${props.duration}ms`,
    '--island-stagger-enter-delay': `${Math.min(relativeIndex * props.delay, props.maxDelay)}ms`,
    '--island-stagger-enter-offset-x': props.offsetX,
    '--island-stagger-enter-offset-y': props.offsetY,
  }
})
</script>
