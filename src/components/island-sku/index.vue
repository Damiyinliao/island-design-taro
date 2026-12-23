<template>
  <view v-if="visible" class="island-sku" @tap.self="close">
    <view class="island-sku__panel">
      <view class="island-sku__row"
        ><text>{{ title }}</text
        ><text aria-label="关闭" @tap="close">×</text></view
      >
      <slot name="summary" :selected="selected" />
      <scroll-view scroll-y class="island-sku__options">
        <button
          v-for="option in options"
          :key="option.id"
          :class="{ 'island-sku__selected': selected?.id === option.id }"
          :disabled="loading || option.disabled || (option.stock != null && option.stock <= 0)"
          @tap="select(option.id)"
        >
          {{ option.name }}{{ option.stock != null && option.stock <= 0 ? '（售罄）' : '' }}
        </button>
        <text v-if="!options.length">暂无可选规格</text></scroll-view
      >
      <view class="island-sku__row"
        >数量<IslandStepper
          v-model="quantity"
          :disabled="!selected || loading"
          :max="selected?.stock ?? Number.MAX_SAFE_INTEGER"
      /></view>
      <IslandButton :disabled="!selected || loading" :loading="loading" @tap="confirm">{{ confirmLabel }}</IslandButton>
    </view></view
  >
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandSku' })
</script>

<script setup lang="ts">
import IslandButton from '../island-button'
import IslandStepper from '../island-stepper'
import { computed, ref, watch } from 'vue'
const props = withDefaults(
  defineProps<{
    visible: boolean
    options: { id: string | number; name: string; stock?: number; disabled?: boolean }[]
    loading?: boolean
    title?: string
    confirmLabel?: string
  }>(),
  { title: '选择商品规格', confirmLabel: '确认规格' }
)
const emit = defineEmits(['update:visible', 'change', 'confirm'])
const selectedId = ref<number | string>()
const quantity = ref(1)
const selected = computed(() =>
  props.options.find((o) => o.id === selectedId.value && !o.disabled && (o.stock == null || o.stock > 0))
)
watch(
  () => props.visible,
  () => {
    selectedId.value = undefined
    quantity.value = 1
  }
)
watch(
  () => selected.value?.stock,
  (stock) => {
    if (stock != null && stock > 0) quantity.value = Math.min(stock, quantity.value)
  }
)
function select(id: string | number) {
  if (props.loading) return
  selectedId.value = id
  quantity.value = 1
  emit('change', selected.value)
}
function confirm() {
  if (!props.loading && selected.value) emit('confirm', selected.value, quantity.value)
}
function close() {
  if (!props.loading) emit('update:visible', false)
}
</script>
