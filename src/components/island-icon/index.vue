<template>
  <image class="island-icon" :src="iconSrc" :style="style" :mode="mode" />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandIcon' })
</script>

<script setup lang="ts">
import { computed } from 'vue'
const props = withDefaults(
  defineProps<{
    name?: string
    icons?: Record<string, string>
    src?: string
    size?: number | string
    width?: number | string
    height?: number | string
    radius?: number | string
    mode?: string
    color?: string
  }>(),
  { size: 40, mode: 'aspectFit', radius: 0 }
)
const unit = (v: number | string) => (typeof v === 'number' ? v + 'rpx' : v)
const style = computed(() => ({
  width: unit(props.width ?? props.size),
  height: unit(props.height ?? props.size),
  borderRadius: unit(props.radius),
}))
const iconSrc = computed(() => {
  const src = props.src || props.icons?.[props.name || ''] || ''
  if (!src.trim().startsWith('<svg')) return getIconSrc(src, props.color)
  return (
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(props.color ? src.replace(/currentColor/g, props.color) : src)
  )
})
function getIconSrc(src: string, color?: string) {
  if (!color || !src.startsWith('data:image/svg+xml')) return src

  let svg: string
  try {
    svg = decodeSvgDataUrl(src)
  } catch {
    return src
  }
  if (!svg) return src

  const coloredSvg = svg.replace(/currentColor/g, color).replace(/(<svg\b)(?![^>]*\scolor=)/, `$1 color="${color}"`)

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(coloredSvg)}`
}

function decodeSvgDataUrl(src: string) {
  const base64Prefix = 'data:image/svg+xml;base64,'
  if (src.startsWith(base64Prefix)) {
    return decodeBase64(src.slice(base64Prefix.length))
  }

  const commaIndex = src.indexOf(',')
  if (commaIndex === -1) return ''
  return decodeURIComponent(src.slice(commaIndex + 1))
}

function decodeBase64(input: string) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  let output = ''
  let buffer = 0
  let bits = 0

  for (const char of input.replace(/=+$/, '')) {
    const value = chars.indexOf(char)
    if (value === -1) continue

    buffer = (buffer << 6) | value
    bits += 6

    if (bits >= 8) {
      bits -= 8
      output += String.fromCharCode((buffer >> bits) & 0xff)
    }
  }

  return output
}
</script>
