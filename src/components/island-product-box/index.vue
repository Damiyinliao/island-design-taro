<template>
  <view class="island-product-box">
    <IslandImage :src="pic" :size="208" :radius="16" mode="aspectFit" preview />
    <view class="island-product-box__info">
      <view class="island-product-box__row"
        ><IslandText :line-count="3">{{ spuName }}</IslandText
        ><slot name="price"><IslandPriceBox v-if="price != null" :number="price" text-color="#a78a50" /></slot
      ></view>
      <view class="island-product-box__row"
        ><IslandText color="#8c8c8c" :size="26" :line-count="3">{{ skuName }}</IslandText
        ><text v-if="count">×{{ count }}</text></view
      ><slot /> </view
  ></view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandProductBox' })
</script>

<script setup lang="ts">
import IslandImage from '../island-image'
import IslandText from '../island-text'
import IslandPriceBox from '../island-price-box'
defineProps<{ pic: string; spuName: string; skuName?: string; count?: number; price?: number }>()
</script>
