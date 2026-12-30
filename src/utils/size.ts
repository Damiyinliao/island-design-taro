import Taro from '@tarojs/taro'

/** 仅供要求传入数值 px 的原生组件使用。 */
export function rpxToPx(value: number): number {
  return (value * Taro.getWindowInfo().windowWidth) / 750
}

/** 750 设计稿尺寸。字符串保留单位，供百分比、calc 和实测 px 使用。 */
export function toCssSize(value: number | string): string {
  return typeof value === 'number' ? value + 'rpx' : value
}
