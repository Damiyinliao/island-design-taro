import { withInstall } from '../../utils'
import Component from './index.vue'
import './style.css'

export const IslandButton = withInstall(Component)
export type { IslandButtonProps } from './types'
export default IslandButton
