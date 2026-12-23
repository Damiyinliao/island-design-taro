<template>
  <view class="island-footer" :style="positionStyle">
    <slot></slot>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandFooter' })
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    position?: 'center' | 'left' | 'right' | 'between' | 'around' | 'evenly'
    height?: number | string
    gap?: number | string
    padding?: number | string
    backgroundColor?: string
  }>(),
  {
    position: 'center',
    height: 140,
    padding: 15,
    backgroundColor: '#fff',
  }
)

const justifyContents = {
  center: 'center',
  left: 'flex-start',
  right: 'flex-end',
  between: 'space-between',
  around: 'space-around',
  evenly: 'space-evenly',
}

const positionStyle = computed(() => {
  return {
    justifyContent: justifyContents[props.position],
    height: typeof props.height === 'number' ? props.height + 'rpx' : props.height,
    gap: typeof props.gap === 'number' ? props.gap + 'rpx' : props.gap,
    '--island-footer-padding': typeof props.padding === 'number' ? `0 ${props.padding}rpx` : `0 ${props.padding}`,
    '--island-footer-background-color': props.backgroundColor || '#fff',
  }
})
</script>
