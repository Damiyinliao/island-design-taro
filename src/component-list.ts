import { catalog } from './catalog'
import * as registry from './components'

type Entry = (typeof catalog)[number]
type LibraryComponent = (typeof registry)[Entry['name']]

export const componentList: ReadonlyArray<Entry & { component: LibraryComponent }> = catalog.map((item) => ({
  ...item,
  component: registry[item.name],
}))
export const components: LibraryComponent[] = componentList.map((item) => item.component)
