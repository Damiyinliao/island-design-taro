<template>
  <view>
    <!-- 蒙层 -->
    <view v-if="show" class="island-modal-mask" @tap.stop="onMaskClick"></view>
    <!-- 模态框 -->
    <view
      v-if="show"
      class="island-modal-container"
      :class="{ 'island-modal-enter': isEntering, 'island-modal-leave': isLeaving }"
      @animationend="onAnimationEnd"
      @tap.stop
    >
      <view class="island-modal-container__inner">
        <view class="island-modal-header">
          <view v-if="props.title" class="island-modal-header__title">{{ props.title }}</view>
          <slot v-else name="header"></slot>
        </view>
        <view class="island-modal-body">
          <slot name="body"><slot /></slot>
        </view>
      </view>
      <view class="island-modal-footer">
        <slot name="footer">
          <view class="island-modal-footer__content">
            <view v-if="showCancel" class="island-modal-footer__btn" @tap="onCancel">{{ props.cancelLabel }}</view>
            <view v-if="showConfirm" class="island-modal-footer__btn" @tap="onConfirm">
              {{ props.confirmLabel }}
            </view>
          </view>
        </slot>
      </view>
    </view>
  </view>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandModal' })
</script>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface Emits {
  (e: 'update:visible', visible: boolean): void
  (e: 'confirm'): void
  (e: 'cancel'): void
  (e: 'mask'): void
}

const props = withDefaults(
  defineProps<{
    title?: string
    visible: boolean
    showCancel?: boolean
    showConfirm?: boolean
    confirmLabel?: string
    cancelLabel?: string
  }>(),
  {
    showCancel: true,
    showConfirm: true,
    confirmLabel: '确定',
    cancelLabel: '取消',
  }
)
const emit = defineEmits<Emits>()

const show = computed(() => props.visible)
const isEntering = ref(false)
const isLeaving = ref(false)

function onCancel() {
  emit('cancel')
  startLeaveAnimation()
}

function onConfirm() {
  emit('confirm')
  startLeaveAnimation()
}

function onMaskClick() {
  emit('mask')
  startLeaveAnimation()
}

function startEnterAnimation() {
  isEntering.value = true
  isLeaving.value = false
}

function startLeaveAnimation() {
  isEntering.value = false
  isLeaving.value = true
}

function onAnimationEnd() {
  if (isLeaving.value) {
    emit('update:visible', false)
    isLeaving.value = false
  }
}

watch(
  () => show.value,
  (newVal) => {
    if (newVal) {
      startEnterAnimation()
    } else {
      startLeaveAnimation()
    }
  },
  { immediate: true }
)
</script>
