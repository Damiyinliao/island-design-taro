import type Component from './index.vue'

export type IslandPageProps = InstanceType<typeof Component>['$props']
