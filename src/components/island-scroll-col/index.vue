<template>
  <view class="island-scroll-col" :style="{ padding: padding + 'px' }">
    <slot name="header" />
    <scroll-view
      :style="{ height: scrollHeight + 'px' }"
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
withDefaults(
  defineProps<{
    scrollHeight?: number
    refreshable?: boolean
    refreshing?: boolean
    loading?: boolean
    showLoading?: boolean
    padding?: number
    requesting?: boolean
  }>(),
  { scrollHeight: 500, padding: 16, showLoading: true }
)
const emit = defineEmits(['refresh', 'reachBottom'])
</script>
