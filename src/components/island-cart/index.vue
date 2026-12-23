<template>
  <view class="island-cart" :class="{ 'island-cart--swing': swing }" @tap="emit('open')" @animationend="swing = false"
    ><slot><image v-if="icon" class="island-cart__icon" :src="icon" /><text v-else>购物车</text></slot
    ><text v-if="count > 0" class="island-cart__badge">{{ count > 99 ? '99+' : count }}</text></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandCart' })
</script>

<script setup lang="ts">
import { ref, watch } from 'vue'
const props = withDefaults(defineProps<{ count?: number; icon?: string }>(), { count: 0 })
const emit = defineEmits(['open'])
const swing = ref(false)
watch(
  () => props.count,
  (val) => {
    swing.value = val > 0
  }
)
</script>
