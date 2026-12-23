<template>
  <canvas :id="canvasId" :canvas-id="canvasId" type="2d" class="island-lottie" :style="canvasStyle" />
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({ name: 'IslandLottie' })
</script>

<script setup lang="ts">
import Taro from '@tarojs/taro'
import { computed, nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import islandAnimation from './island.json'

type Point = [number, number]

type ShapePath = {
  i: Point[]
  o: Point[]
  v: Point[]
  c: boolean
}

type LottieShapeItem = {
  ty: string
  ks?: {
    k?: ShapePath
  }
  g?: {
    k?: {
      k?: number[]
    }
  }
  w?: {
    k?: number
  }
  it?: LottieShapeItem[]
}

type LottieLayer = {
  shapes?: LottieShapeItem[]
}

type StrokePath = {
  path: ShapePath
  stops: Array<{ offset: number; color: string }>
  width: number
}

type CubicSegment = {
  p0: Point
  p1: Point
  p2: Point
  p3: Point
}

const props = withDefaults(
  defineProps<{
    size?: number | string
    width?: number | string
    height?: number | string
    duration?: number
    autoplay?: boolean
    loop?: boolean
  }>(),
  {
    size: 320,
    duration: 2000,
    autoplay: true,
    loop: true,
  }
)

const canvasId = `island-lottie-${Math.random().toString(36).slice(2)}`
const viewBoxWidth = 320
const viewBoxHeight = 360
let version = 0
let canvas: any
let context: any
let frameId = 0
let timerId = 0
let startTime = 0

const toRpx = (value: number | string | undefined) => {
  if (value === undefined) return undefined
  return typeof value === 'string' ? value : `${value}rpx`
}

const canvasStyle = computed(() => {
  const width = toRpx(props.width || props.size)
  const height = toRpx(props.height || (typeof props.size === 'number' ? props.size * 1.125 : undefined))

  return {
    width,
    height,
  }
})

function isSamePoint(first: Point, second: Point) {
  return first[0] === second[0] && first[1] === second[1]
}

function rotateClosedPathToTop(path: ShapePath): ShapePath {
  if (!path.c) return path

  const lastIndex = path.v.length - 1
  const hasDuplicateClosePoint = isSamePoint(path.v[0], path.v[lastIndex])
  const end = hasDuplicateClosePoint ? lastIndex : path.v.length
  const points = path.v.slice(0, end)
  const inTangents = path.i.slice(0, end)
  const outTangents = path.o.slice(0, end)
  const topIndex = points.reduce((bestIndex, current, index) => {
    return current[1] < points[bestIndex][1] ? index : bestIndex
  }, 0)

  return {
    ...path,
    v: [...points.slice(topIndex), ...points.slice(0, topIndex)],
    i: [...inTangents.slice(topIndex), ...inTangents.slice(0, topIndex)],
    o: [...outTangents.slice(topIndex), ...outTangents.slice(0, topIndex)],
  }
}

function gradientStops(values: number[] = []) {
  const stops: any[] = []

  for (let index = 0; index < values.length; index += 4) {
    stops.push({
      offset: values[index],
      color: `rgb(${Math.round(values[index + 1] * 255)}, ${Math.round(
        values[index + 2] * 255
      )}, ${Math.round(values[index + 3] * 255)})`,
    })
  }

  return stops
}

function getStrokePaths() {
  const layers = islandAnimation.layers as LottieLayer[]

  return layers.flatMap((layer, layerIndex) => {
    return (layer.shapes ?? []).flatMap((group) => {
      const items = group.it ?? []
      const shape = items.find((item) => item.ty === 'sh')
      const stroke = items.find((item) => item.ty === 'gs')

      if (!shape?.ks?.k) return []

      return [
        {
          path: layerIndex === 0 ? rotateClosedPathToTop(shape.ks.k) : shape.ks.k,
          stops: gradientStops(stroke?.g?.k?.k),
          width: stroke?.w?.k ?? 4.6,
        },
      ]
    })
  })
}

const strokePaths = getStrokePaths()

function cubicPoint(segment: CubicSegment, progress: number): Point {
  const inverse = 1 - progress
  const inverse2 = inverse * inverse
  const progress2 = progress * progress

  return [
    inverse2 * inverse * segment.p0[0] +
      3 * inverse2 * progress * segment.p1[0] +
      3 * inverse * progress2 * segment.p2[0] +
      progress2 * progress * segment.p3[0],
    inverse2 * inverse * segment.p0[1] +
      3 * inverse2 * progress * segment.p1[1] +
      3 * inverse * progress2 * segment.p2[1] +
      progress2 * progress * segment.p3[1],
  ]
}

function pathSegments(path: ShapePath) {
  const segments: CubicSegment[] = []

  for (let index = 1; index < path.v.length; index++) {
    const previous = path.v[index - 1]
    const current = path.v[index]

    segments.push({
      p0: previous,
      p1: [previous[0] + path.o[index - 1][0], previous[1] + path.o[index - 1][1]],
      p2: [current[0] + path.i[index][0], current[1] + path.i[index][1]],
      p3: current,
    })
  }

  if (path.c) {
    const previous = path.v[path.v.length - 1]
    const current = path.v[0]

    segments.push({
      p0: previous,
      p1: [previous[0] + path.o[path.o.length - 1][0], previous[1] + path.o[path.o.length - 1][1]],
      p2: [current[0] + path.i[0][0], current[1] + path.i[0][1]],
      p3: current,
    })
  }

  return segments
}

function ease(progress: number) {
  return progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2
}

function drawStroke(strokePath: StrokePath, progress: number) {
  const segments = pathSegments(strokePath.path)
  const segmentProgress = Math.min(Math.max(progress, 0), 1) * segments.length
  const gradient = context.createLinearGradient(-124, -134, 124, 134)

  strokePath.stops.forEach((stop) => {
    gradient.addColorStop(stop.offset, stop.color)
  })

  context.beginPath()
  context.lineWidth = strokePath.width
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.strokeStyle = gradient

  segments.forEach((segment, index) => {
    const currentProgress = Math.min(Math.max(segmentProgress - index, 0), 1)

    if (currentProgress <= 0) return

    context.moveTo(segment.p0[0], segment.p0[1])

    for (let step = 1; step <= 18 * currentProgress; step++) {
      const point = cubicPoint(segment, step / 18)
      context.lineTo(point[0], point[1])
    }
  })

  context.stroke()
}

function draw(progress: number, width: number, height: number) {
  context.clearRect(0, 0, width, height)
  context.save()
  context.scale(width / viewBoxWidth, height / viewBoxHeight)
  context.translate(160, 180)

  drawStroke(strokePaths[0], ease(progress))
  drawStroke(strokePaths[1], ease(Math.max(0, progress - 0.06) / 0.94))

  context.restore()
}

function requestFrame(callback: FrameRequestCallback) {
  if (canvas?.requestAnimationFrame) {
    return canvas.requestAnimationFrame(callback)
  }

  timerId = setTimeout(() => callback(Date.now()), 1000 / 60) as unknown as number
  return timerId
}

function cancelFrame() {
  if (canvas?.cancelAnimationFrame && frameId) {
    canvas.cancelAnimationFrame(frameId)
  }

  if (timerId) {
    clearTimeout(timerId)
  }
}

function start(width: number, height: number) {
  cancelFrame()
  startTime = Date.now()

  const tick = () => {
    const elapsed = Date.now() - startTime
    const progress = Math.min(elapsed / props.duration, 1)

    draw(progress, width, height)

    if (progress < 1 || props.loop) {
      if (progress >= 1) startTime = Date.now()
      frameId = requestFrame(tick)
    }
  }

  tick()
}

function initCanvas() {
  const current = ++version
  cancelFrame()
  nextTick(() => {
    const query = Taro.createSelectorQuery()

    query
      .select(`#${canvasId}`)
      .fields({ node: true, size: true })
      .exec((res) => {
        const nodeInfo = res?.[0]

        if (current !== version || !nodeInfo?.node) return

        const systemInfo = Taro.getSystemInfoSync()
        const pixelRatio = systemInfo.pixelRatio || 1
        const width = nodeInfo.width || viewBoxWidth
        const height = nodeInfo.height || viewBoxHeight

        canvas = nodeInfo.node
        context = canvas.getContext('2d')
        canvas.width = width * pixelRatio
        canvas.height = height * pixelRatio
        context.scale(pixelRatio, pixelRatio)

        if (props.autoplay) {
          start(width, height)
        } else {
          draw(1, width, height)
        }
      })
  })
}

onMounted(() => {
  initCanvas()
})

onBeforeUnmount(() => {
  version++
  cancelFrame()
})

watch(
  () => [props.size, props.width, props.height, props.duration, props.autoplay, props.loop],
  () => {
    initCanvas()
  }
)
</script>
