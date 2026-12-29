import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsNav',
  tier: 'pattern',
  summary: 'Navigation principale : pastilles en format large ; page en cours ou retour en format étroit, où le menu est dans DsRail.',
  use: ['Une fois par page, dans le slot nav d’un layout.'],
  avoid: ['Filtres ou onglets dans une page.'],
  figma: ['1033:1703', '885:275', '885:338'],
  examples: [
    { title: 'Page en cours', props: { current: '#services', links: [{ label: 'Services', to: '#services' }, { label: 'Artistes accompagné·es', shortLabel: 'Artistes', to: '#artistes' }, { label: 'À propos', to: '#a-propos' }, { label: 'Contact', to: '#contact' }] } },
  ],
} satisfies DsMeta
