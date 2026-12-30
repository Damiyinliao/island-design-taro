<template>
  <view class="island-tab" :style="{ height: toCssSize(height), background }">
    <view
      class="island-tab__list"
      :class="['island-tab__list--' + size, { 'island-tab__list--border': !noBorder }]"
      :style="{ height: toCssSize(height), background, top: size === 'big' ? toCssSize(navHeight) : undefined }"
    >
      <view
        v-for="item in tabList"
        :key="item.id"
        class="island-tab__item"
        :class="{ 'island-tab__item--active': tab === item.id }"
        @tap="select(item.id)"
      >
        <slot name="item" :item="item" :active="tab === item.id">{{ item.name }}</slot>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandTab' })
</script>

<script setup lang="ts">
import { toCssSize } from '../../utils/size'

withDefaults(
  defineProps<{
    tab: number | string
    tabList: { id: number | string; name: string }[]
    height?: number | string
    navHeight?: number | string
    background?: string
    noBorder?: boolean
    size?: 'big' | 'small'
  }>(),
  { height: 100, navHeight: 0, background: '#fff', size: 'big' }
)
const emit = defineEmits<{ (e: 'update:tab', id: string | number): void; (e: 'change', id: string | number): void }>()
function select(id: string | number) {
  emit('update:tab', id)
  emit('change', id)
}
</script>
