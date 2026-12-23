<template>
  <view class="island-tabbar"
    ><view
      v-for="item in items"
      :key="item.id"
      class="island-tabbar__item"
      :class="{ 'island-tabbar__item--active': modelValue === item.id }"
      @tap="select(item.id)"
      ><slot name="item" :item="item" :active="modelValue === item.id"
        ><image
          v-if="item.icon"
          class="island-tabbar__icon"
          mode="aspectFit"
          :src="modelValue === item.id && item.selectedIcon ? item.selectedIcon : item.icon"
        /><text>{{ item.name }}</text></slot
      ></view
    ></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandTabbar' })
</script>

<script setup lang="ts">
defineProps<{
  modelValue: string | number
  items: { id: string | number; name: string; icon?: string; selectedIcon?: string }[]
}>()
const emit = defineEmits(['update:modelValue', 'change'])
function select(id: string | number) {
  emit('update:modelValue', id)
  emit('change', id)
}
</script>
