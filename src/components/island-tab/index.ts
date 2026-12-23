import { withInstall } from '../../utils'
import Component from './index.vue'
import './style.css'

export const IslandTab = withInstall(Component)
export type { IslandTabProps } from './types'
export default IslandTab
