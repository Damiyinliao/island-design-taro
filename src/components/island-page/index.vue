<template>
  <view class="island-page" :style="rootStyle">
    <view class="island-page__bg"></view>
    <island-navbar
      v-if="props.showNav"
      :title="props.navTitle"
      background="transparent"
      :back-icon="props.back"
      :show-home-icon="!!homeUrl"
      :home-url="homeUrl"
    />
    <view class="island-page__content" :style="props.rootStyle">
      <slot></slot>
    </view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandPage' })
</script>

<script setup lang="ts">
import IslandNavbar from '../island-navbar'

import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    homeUrl?: string
    backgroundImage?: string
    background?: string
    showNav?: boolean
    navTitle?: string
    rootStyle?: Record<string, any>
    padding?: number
    back?: boolean
  }>(),
  {
    showNav: true,
    padding: 0,
    back: true,
  }
)

const rootStyle = computed(() => ({
  backgroundColor: props.background || '#FDFAF3',
  '--island-page-bg': props.backgroundImage ? `url("${props.backgroundImage}")` : 'none',
  padding: props.padding + 'rpx',
}))
</script>
