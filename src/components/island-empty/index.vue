<template>
  <view class="island-empty"
    ><slot name="image"><image v-if="image" :src="image" class="island-empty__image" mode="aspectFit" /></slot>
    <text>{{ loggedIn ? description : '登录已过期或暂未登录' }}</text>
    <slot
      ><IslandButton v-if="!loggedIn" @tap="emit('login')">登录查看</IslandButton
      ><IslandButton v-else-if="showRefresh" @tap="emit('refresh')">刷新</IslandButton></slot
    ></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandEmpty' })
</script>

<script setup lang="ts">
import IslandButton from '../island-button'
withDefaults(defineProps<{ description?: string; image?: string; showRefresh?: boolean; loggedIn?: boolean }>(), {
  description: '暂无数据',
  loggedIn: true,
})
const emit = defineEmits(['refresh', 'login'])
</script>
