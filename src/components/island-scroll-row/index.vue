<template>
  <view class="island-scroll-row" :style="containerStyle">
    <scroll-view class="scroll-wrapper" :scroll-x="true" :enable-flex="true" :scroll-with-animation="true">
      <slot></slot>
    </scroll-view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandScrollRow' })
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  height: number
}>()

const containerStyle = computed(() => ({
  width: '100%',
  '--island-scroll-row-height': `${props.height}rpx`,
}))
</script>
