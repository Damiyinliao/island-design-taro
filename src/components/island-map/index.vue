<template>
  <view class="island-map" :style="{ height: props.height }">
    <map
      style="width: 100%; height: 100%"
      :longitude="props.longitude"
      :latitude="props.latitude"
      :markers="markers"
      @markertap="handleNavigation"
      @error="emit('error', $event)"
    />
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandMap' })
</script>

<script setup lang="ts">
import Taro from '@tarojs/taro'
import { computed } from 'vue'

const props = defineProps<{
  longitude: number
  latitude: number
  name?: string
  title?: string
  markerIcon?: string
  height: string
}>()
const emit = defineEmits(['error', 'marker-tap'])
const markers = computed(() => [
  {
    id: 1,
    longitude: Number(props.longitude),
    latitude: Number(props.latitude),
    width: 25,
    height: 25,
    iconPath:
      props.markerIcon ||
      'https://whkjout.oss-cn-hangzhou.aliyuncs.com/whkjout/file/island-1-2-76ccc72e361046e39efd77a3ce7da532.png',
  },
])

function handleNavigation() {
  emit('marker-tap')
  Taro.openLocation({
    latitude: Number(props.latitude),
    longitude: Number(props.longitude),
    scale: 18,
    name: props.name,
    address: props.title,
  })
}
</script>
