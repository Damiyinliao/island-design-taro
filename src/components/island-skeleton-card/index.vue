<template>
  <view class="island-skeleton-card" :style="rootStyle">
    <view class="island-skeleton-card__image"></view>
    <view class="island-skeleton-card__title"></view>
    <view class="island-skeleton-card__line"></view>
    <view class="island-skeleton-card__bars">
      <view class="island-skeleton-card__bar" v-for="(_, index) in 4" :key="index"></view>
    </view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandSkeletonCard' })
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    width?: number
    height?: number
  }>(),
  {
    width: 330,
    height: 472,
  }
)

const rootStyle = computed(() => ({
  background: '#fff',
  '--island-skeleton-card-width': `${props.width}rpx`,
  '--island-skeleton-card-height': `${props.height}rpx`,
  '--island-skeleton-card-background': '#f2f2f2',
}))
</script>
