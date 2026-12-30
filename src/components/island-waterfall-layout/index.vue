<template>
  <view class="island-waterfall-layout" :style="{ background, paddingBottom: placeholder ? toCssSize(tabbarHeight) : '0' }">
    <grid-view v-if="nativeGrid" type="masonry" :cross-axis-count="columns" :main-axis-gap="rpxToPx(18)" :cross-axis-gap="rpxToPx(gap)"
      ><slot
    /></grid-view>
    <view v-else :style="{ columnCount: columns, columnGap: toCssSize(gap) }"><slot /></view>
    <view v-if="loading">加载中···</view
    ><view v-else-if="dataLength < dataTotal" @tap="emit('activeLoad')">点击加载更多</view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandWaterfallLayout' })
</script>

<script setup lang="ts">
import { rpxToPx, toCssSize } from '../../utils/size'

withDefaults(
  defineProps<{
    background?: string
    loading?: boolean
    dataTotal?: number
    dataLength?: number
    placeholder?: boolean
    tabbarHeight?: number | string
    columns?: number
    gap?: number
    nativeGrid?: boolean
  }>(),
  { columns: 2, gap: 26, dataTotal: 0, dataLength: 0, tabbarHeight: 0, background: '#fff' }
)
const emit = defineEmits(['activeLoad'])
</script>
