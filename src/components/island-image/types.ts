import type { ImageProps } from '@tarojs/components'

export interface IslandImageProps {
  /** 图片地址 */
  src?: string
  /** 宽度：数字按 rpx，字符串原样输出（如 '100%'、'320rpx'） */
  width?: number | string
  /** 高度：数字按 rpx，字符串原样输出 */
  height?: number | string
  /** 宽高快捷尺寸（rpx），width / height 优先 */
  size?: number
  /** 圆角：数字按 rpx，字符串原样输出（如 '50%'） */
  radius?: number | string
  /** 图片裁剪、缩放模式，默认 widthFix */
  mode?: keyof ImageProps.Mode
  /** 点击图片时是否预览大图，默认 false */
  preview?: boolean
  /** 懒加载，默认 true */
  lazyLoad?: boolean
  /** 遮罩最短展示时间（ms），避免缓存图瞬间加载导致闪烁，默认 300 */
  minDuration?: number
  /** 图片淡入与遮罩淡出时长（ms），默认 600 */
  duration?: number
  /** 加载遮罩底色，默认 '#F2F3F5' */
  maskColor?: string
}
