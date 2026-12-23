<template>
  <view class="island-tab" :style="{ height: height + 'px', background }">
    <view
      class="island-tab__list"
      :class="['island-tab__list--' + size, { 'island-tab__list--border': !noBorder }]"
      :style="{ height: height + 'px', background, top: size === 'big' ? navHeight + 'px' : undefined }"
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
withDefaults(
  defineProps<{
    tab: number | string
    tabList: { id: number | string; name: string }[]
    height?: number
    navHeight?: number
    background?: string
    noBorder?: boolean
    size?: 'big' | 'small'
  }>(),
  { height: 50, navHeight: 0, background: '#fff', size: 'big' }
)
const emit = defineEmits<{ (e: 'update:tab', id: string | number): void; (e: 'change', id: string | number): void }>()
function select(id: string | number) {
  emit('update:tab', id)
  emit('change', id)
}
</script>
