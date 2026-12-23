import type Component from './index.vue'

export type IslandCartProps = InstanceType<typeof Component>['$props']
