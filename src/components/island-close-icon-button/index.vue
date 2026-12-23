<template>
  <view class="island-close-icon-button" @tap="emit('click')">
    <image v-if="props.icon" class="island-close-icon-button__icon" :src="props.icon" /><view
      v-else
      class="island-close-icon-button__power"
    />
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandCloseIconButton' })
</script>

<script setup lang="ts">
const props = withDefaults(defineProps<{ icon?: string }>(), { icon: '' })
const emit = defineEmits(['click'])
</script>
