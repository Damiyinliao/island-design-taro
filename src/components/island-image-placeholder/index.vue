<template>
  <view class="island-image-placeholder" :style="rootStyle">
    <island-text color="#7191B0" :size="20">{{ props.name }}</island-text>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandImagePlaceholder' })
</script>

<script setup lang="ts">
import IslandText from '../island-text'

import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    width?: number | string
    height?: number | string
    name?: string
    radius?: number | string
  }>(),
  {
    width: '100%',
    height: '100%',
    name: '图片占位',
    radius: 14,
  }
)

const rootStyle = computed(() => {
  return {
    width: typeof props.width === 'string' ? props.width : `${props.width}rpx`,
    height: typeof props.height === 'string' ? props.height : `${props.height}rpx`,
    borderRadius: typeof props.radius === 'string' ? props.radius : `${props.radius}rpx`,
  }
})
</script>
