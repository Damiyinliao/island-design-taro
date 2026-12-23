import type { App } from 'vue'
import { components } from './component-list'

export * from './components'
export { componentList } from './component-list'

export default {
  install(app: App) {
    components.forEach((component) => app.use(component))
  },
}
