<template>
  <view class="island-bottom-close"><IslandCloseIconButton :icon="icon" @click="handleBack" /></view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandBottomClose' })
</script>

<script setup lang="ts">
import IslandCloseIconButton from '../island-close-icon-button'
import Taro from '@tarojs/taro'
const props = defineProps<{ icon?: string; backFunc?: () => void }>()
function handleBack() {
  if (props.backFunc) props.backFunc()
  else Taro.navigateBack()
}
</script>
