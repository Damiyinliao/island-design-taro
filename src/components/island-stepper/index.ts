import { withInstall } from '../../utils'
import Component from './index.vue'
import './style.css'

export const IslandStepper = withInstall(Component)
export type { IslandStepperProps } from './types'
export default IslandStepper
