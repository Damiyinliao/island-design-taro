<template>
  <view class="island-price-box" :style="{ color: textColor, fontSize: toCssSize(textSize), fontWeight: textWeight }">
    <slot v-if="showIcon" name="icon"
      ><image v-if="icon" :src="icon" :style="{ width: iconSize + 'rpx', height: iconSize + 'rpx' }" /><text
        v-else
        :style="{ color: iconColor, fontSize: iconSize + 'rpx' }"
        >{{ type === 'rmb' ? '¥' : '浪花' }}</text
      ></slot
    >
    <text>{{ discounted ? discountNumber : price }}</text
    ><text v-if="discounted" class="island-price-box__original">{{ price }}</text
    ><slot name="right" />
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandPriceBox' })
</script>

<script setup lang="ts">
import { toCssSize } from '../../utils/size'

import { computed } from 'vue'
const props = withDefaults(
  defineProps<{
    type?: 'rmb' | 'coin' | 'new-langhua'
    number?: number
    discountNumber?: number
    showIcon?: boolean
    icon?: string
    iconColor?: string
    iconSize?: number
    textSize?: number | string
    textWeight?: number
    textColor?: string
    divide?: boolean
  }>(),
  {
    type: 'coin',
    number: 0,
    divide: true,
    showIcon: true,
    iconColor: '#7f7d7d',
    iconSize: 30,
    textSize: 36,
    textWeight: 700,
    textColor: '#ff5201',
  }
)
const price = computed(() => (props.type === 'rmb' && props.divide ? props.number / 100 : props.number))
const discounted = computed(() => props.discountNumber != null && props.discountNumber > 0)
</script>
