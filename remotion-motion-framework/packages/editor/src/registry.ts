import type { CompositionRegistry } from './types'

/**
 * Empty composition registry.
 *
 * In a real project, you would populate this by importing your compositions:
 *
 * import { TitleScene } from '../../src/compositions/TitleScene'
 * import { FlickerText } from '../../src/compositions/FlickerText'
 *
 * export const compositionRegistry: CompositionRegistry = {
 *   TitleScene: {
 *     id: 'TitleScene',
 *     component: TitleScene,
 *     defaultDuration: 90,
 *     displayName: 'Title Scene',
 *     category: 'text-effect',
 *     color: '#a78bfa',
 *   },
 *   ...
 * }
 */
export const compositionRegistry: CompositionRegistry = {}

export const registryEntries = Object.values(compositionRegistry)

export const categorizedEntries = {
  sequence: registryEntries.filter((e) => e.category === 'sequence'),
  'text-effect': registryEntries.filter((e) => e.category === 'text-effect'),
  dashboard: registryEntries.filter((e) => e.category === 'dashboard'),
  closeup: registryEntries.filter((e) => e.category === 'closeup'),
}

export const categoryLabels: Record<string, string> = {
  sequence: 'Sequences',
  'text-effect': 'Text Effects',
  dashboard: 'Dashboards',
  closeup: 'Closeups',
}
