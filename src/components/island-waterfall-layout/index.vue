<template>
  <view class="island-waterfall-layout" :style="{ background, paddingBottom: placeholder ? tabbarHeight + 'px' : '0' }">
    <grid-view v-if="nativeGrid" type="masonry" :cross-axis-count="columns" :main-axis-gap="9" :cross-axis-gap="gap"
      ><slot
    /></grid-view>
    <view v-else :style="{ columnCount: columns, columnGap: gap + 'px' }"><slot /></view>
    <view v-if="loading">加载中···</view
    ><view v-else-if="dataLength < dataTotal" @tap="emit('activeLoad')">点击加载更多</view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandWaterfallLayout' })
</script>

<script setup lang="ts">
withDefaults(
  defineProps<{
    background?: string
    loading?: boolean
    dataTotal?: number
    dataLength?: number
    placeholder?: boolean
    tabbarHeight?: number
    columns?: number
    gap?: number
    nativeGrid?: boolean
  }>(),
  { columns: 2, gap: 13, dataTotal: 0, dataLength: 0, tabbarHeight: 0, background: '#fff' }
)
const emit = defineEmits(['activeLoad'])
</script>
