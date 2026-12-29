import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsRail',
  tier: 'pattern',
  summary: 'Bande pétrole : signature verticale en format large, barre « Menu » en format étroit.',
  use: ['Une fois par page, dans le slot rail d’un layout.'],
  avoid: ['L’utiliser sans `menu` sur une page du site : le format étroit n’aurait plus de navigation.'],
  figma: ['1033:1781', '885:275'],
  examples: [{ title: 'Format étroit', props: { label: 'Bureau de gestion culturelle', link: { label: 'Intranet', to: '#' }, menu: { links: [{ label: 'Services', to: '#services' }] } } }],
} satisfies DsMeta
