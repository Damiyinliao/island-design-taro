<template>
  <view v-show="visible" class="island-back-top" @tap="back"
    ><slot
      ><text>↑</text><text>{{ tip }}</text></slot
    ></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandBackTop' })
</script>

<script setup lang="ts">
import { ref } from 'vue'
import Taro from '@tarojs/taro'
const props = withDefaults(defineProps<{ tip?: string; threshold?: number; duration?: number }>(), {
  tip: '顶部',
  threshold: 300,
  duration: 300,
})
const visible = ref(false)
Taro.usePageScroll(({ scrollTop }) => {
  visible.value = scrollTop > props.threshold
})
function back() {
  Taro.pageScrollTo({ scrollTop: 0, duration: props.duration })
}
</script>
