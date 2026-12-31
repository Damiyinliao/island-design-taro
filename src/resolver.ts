import { catalog } from './catalog'

export interface IslandDesignTaroResolverOptions {
  importStyle?: boolean
}

interface ComponentResolveResult {
  name: string
  from: string
  sideEffects?: string
}

interface ComponentResolver {
  type: 'component'
  resolve: (name: string) => ComponentResolveResult | undefined
}

const packageName = '@h.w./island-design-taro'
const stylePath = `${packageName}/style.css`
const componentPaths = new Map<string, string>(catalog.map(({ name, path }) => [name, path]))

export default function IslandDesignTaroResolver(options: IslandDesignTaroResolverOptions = {}): ComponentResolver {
  const { importStyle = true } = options

  return {
    type: 'component',
    resolve: (name) => {
      const path = componentPaths.get(name)
      if (!path) return undefined

      return {
        name,
        from: `${packageName}/components/${path}`,
        sideEffects: importStyle ? stylePath : undefined,
      }
    },
  }
}
