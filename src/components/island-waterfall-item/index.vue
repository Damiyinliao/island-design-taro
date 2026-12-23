<template>
  <view class="island-waterfall-item" :style="{ background }">
    <image
      v-if="img"
      :src="img"
      mode="widthFix"
      class="island-waterfall-item__image"
      :style="{ height: loaded ? 'auto' : imgHeight + 'rpx' }"
      @load="loaded = true"
      @error="emit('error', $event)"
    />
    <IslandImagePlaceholder v-else :height="imgHeight" />
    <slot name="desc"
      ><view class="island-waterfall-item__info"
        ><IslandText color="#323232" :weight="350">{{ name }}</IslandText>
        <view class="island-waterfall-item__row"
          ><IslandPriceBox :number="price" :discount-number="discountPrice" text-color="#a78a50" /><text
            >已兑{{ salesCount }}</text
          ></view
        ></view
      ></slot
    ></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandWaterfallItem' })
</script>

<script setup lang="ts">
import IslandPriceBox from '../island-price-box'
import IslandText from '../island-text'
import IslandImagePlaceholder from '../island-image-placeholder'
import { ref, watch } from 'vue'
const props = withDefaults(
  defineProps<{
    background?: string
    img?: string
    name?: string
    price?: number
    salesCount?: number
    imgHeight?: number
    discountPrice?: number
  }>(),
  { background: '#fffefb', salesCount: 0, imgHeight: 330 }
)
const emit = defineEmits(['error'])
const loaded = ref(false)
watch(
  () => props.img,
  () => {
    loaded.value = false
  }
)
</script>
