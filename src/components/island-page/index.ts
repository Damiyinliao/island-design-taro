import { withInstall } from '../../utils'
import Component from './index.vue'
import './style.css'

export const IslandPage = withInstall(Component)
export type { IslandPageProps } from './types'
export default IslandPage
