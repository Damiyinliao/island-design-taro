<template>
  <button class="island-button" :style="style">
    <slot>{{ title }}</slot>
  </button>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandButton' })
</script>

<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(
  defineProps<{
    color?: string
    roundRadius?: number
    textColor?: string
    textSize?: number
    weight?: number
    borderWidth?: number
    borderWith?: number
    buttonWidth?: number
    title?: string
    padding?: string
  }>(),
  {
    color: 'linear-gradient(to right,#2F78C8,#76B0F2)',
    roundRadius: 70,
    textColor: '#fff',
    textSize: 32,
    weight: 500,
    padding: '0 80rpx',
  }
)
const style = computed(() => ({
  background: props.color,
  borderRadius: props.roundRadius + 'rpx',
  color: props.textColor,
  fontSize: props.textSize + 'rpx',
  fontWeight: props.weight,
  padding: props.padding,
  width: props.buttonWidth ? props.buttonWidth + 'rpx' : undefined,
  borderWidth: (props.borderWidth ?? props.borderWith ?? 0) + 'rpx',
}))
</script>
