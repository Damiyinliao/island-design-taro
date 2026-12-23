<template>
  <IslandAnimateModal :visible="visible" :show-close="false" @mask-click="dismiss">
    <view class="island-address-popup">
      <IslandMap
        v-if="visible"
        height="160px"
        :longitude="lon"
        :latitude="lat"
        :name="name"
        :title="address"
        :marker-icon="markerIcon"
      />
      <view class="island-address-popup__name">{{ name }}</view>
      <view class="island-address-popup__address">{{ address }}</view>
      <view class="island-address-popup__confirm" @tap="emit('confirm')">确认</view></view
    >
  </IslandAnimateModal>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandAddressPopup' })
</script>

<script setup lang="ts">
import IslandAnimateModal from '../island-animate-modal'
import IslandMap from '../island-map'
defineProps<{ visible: boolean; lon: number; lat: number; name: string; address: string; markerIcon?: string }>()
const emit = defineEmits(['update:visible', 'confirm', 'mask'])
function dismiss() {
  emit('mask')
  emit('update:visible', false)
}
</script>
