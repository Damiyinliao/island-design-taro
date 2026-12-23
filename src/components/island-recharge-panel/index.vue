<template>
  <view class="island-recharge-panel">
    <view class="island-recharge-panel__header"
      ><slot name="title">充值</slot><IslandCloseIconButton @click="emit('close')"
    /></view>
    <view class="island-recharge-panel__balance">当前浪花: {{ balance }}</view>
    <text>请选择充值金额</text>
    <view class="island-recharge-box">
      <view class="island-amount-box-list"
        ><view
          v-for="(item, index) in plans"
          :key="item.id"
          class="island-recharge-amount"
          :class="{ active: index === modelValue }"
          @tap="emit('update:modelValue', index)"
          >￥{{ item.money }}</view
        ></view
      >
      <text>充值权益：</text>
      <view class="island-recharge-rights"
        ><view v-for="(item, index) in plans[modelValue]?.offsetList" :key="item.id"
          >{{ index + 1 }}.{{ item.offsetActivityName }}</view
        ></view
      >
    </view>
    <view class="island-recharge-confirm" @tap="plans[modelValue] && emit('confirm', plans[modelValue])">确认充值</view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandRechargePanel' })
</script>

<script setup lang="ts">
import IslandCloseIconButton from '../island-close-icon-button'
withDefaults(
  defineProps<{
    modelValue?: number
    balance?: number
    plans: { id: string | number; money: number; offsetList?: { id: string | number; offsetActivityName: string }[] }[]
  }>(),
  { modelValue: 0, balance: 0 }
)
const emit = defineEmits(['update:modelValue', 'close', 'confirm'])
</script>
