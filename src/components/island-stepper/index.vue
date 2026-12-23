<template>
  <view class="island-stepper" :class="'island-stepper--' + size">
    <button :disabled="disabled || modelValue <= min" @tap="change(-1)" aria-label="减少">−</button>
    <input type="number" :disabled="disabled" :value="String(modelValue)" @blur="onBlur" />
    <button :disabled="disabled || modelValue >= max" @tap="change(1)" aria-label="增加">+</button>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandStepper' })
</script>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: number
    size?: 'small' | 'normal' | 'large'
    min?: number
    max?: number
    step?: number
    disabled?: boolean
  }>(),
  { modelValue: 1, size: 'small', min: 1, max: Number.MAX_SAFE_INTEGER, step: 1 }
)
const emit = defineEmits(['update:modelValue', 'change', 'minus', 'plus'])
function update(value: number) {
  if (props.disabled || !Number.isFinite(value)) return
  const next = Math.max(props.min, Math.min(props.max, Math.trunc(value)))
  if (next === props.modelValue) return
  emit('update:modelValue', next)
  emit('change', next)
}
function change(direction: number) {
  if (props.disabled) return
  update(props.modelValue + direction * props.step)
  emit(direction > 0 ? 'plus' : 'minus')
}
function onBlur(event: Event) {
  const value = (event as unknown as { detail: { value: string } }).detail.value
  update(Number(value))
}
</script>
