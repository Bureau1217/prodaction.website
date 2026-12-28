import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsSocialLinks',
  tier: 'pattern',
  summary: 'Groupe d’icônes de contact et de réseaux.',
  use: ['Bande verticale, menu étroit.'],
  avoid: ['Partage de contenu.'],
  figma: ['1033:1782'],
  examples: [{ title: 'row', props: { links: [{ icon: 'at', label: 'E-mail', to: '#mail' }, { icon: 'instagram', label: 'Instagram', to: '#ig' }, { icon: 'linkedin', label: 'LinkedIn', to: '#in' }] }, surface: 'rail' }],
} satisfies DsMeta
