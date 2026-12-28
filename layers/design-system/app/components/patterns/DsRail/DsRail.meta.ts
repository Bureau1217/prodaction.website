import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsRail',
  tier: 'pattern',
  summary: 'Bande de marque : verticale en format large, horizontale en format étroit.',
  use: ['Une fois par page, dans le slot rail d’un layout.'],
  avoid: ['Y ajouter de la navigation : elle est dans DsNav.'],
  figma: ['1033:1781', '885:275'],
  examples: [{ title: 'Horizontale', props: { label: 'Bureau de gestion culturelle', link: { label: 'Intranet', to: '#' } } }],
} satisfies DsMeta
