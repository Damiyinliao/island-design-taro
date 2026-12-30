<template>
  <view class="island-scroll-col" :style="{ padding: toCssSize(padding) }">
    <slot name="header" />
    <scroll-view
      :style="{ height: toCssSize(scrollHeight) }"
      scroll-y
      enhanced
      :refresher-enabled="refreshable"
      :refresher-triggered="refreshing"
      @refresherrefresh="emit('refresh')"
      @scrolltolower="!loading && !requesting && emit('reachBottom')"
    >
      <slot /><view v-if="showLoading && loading" class="island-scroll-col__loading">加载中···</view>
    </scroll-view></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandScrollCol' })
</script>

<script setup lang="ts">
import { toCssSize } from '../../utils/size'

withDefaults(
  defineProps<{
    scrollHeight?: number | string
    refreshable?: boolean
    refreshing?: boolean
    loading?: boolean
    showLoading?: boolean
    padding?: number | string
    requesting?: boolean
  }>(),
  { scrollHeight: 1000, padding: 32, showLoading: true }
)
const emit = defineEmits(['refresh', 'reachBottom'])
</script>
