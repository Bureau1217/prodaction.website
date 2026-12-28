import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsPill',
  tier: 'primitive',
  summary: 'Pastille de navigation, 30 px de haut.',
  use: ['Entrée de navigation, bouton Menu / Fermer, retour.'],
  avoid: ['Action de la page : utiliser DsButton.', 'Étiquette non cliquable : utiliser DsTag.'],
  figma: ['1033:1704', '1033:1706'],
  examples: [
    { title: 'Par défaut', props: { to: '#' }, slots: { default: 'Services' } },
    { title: 'Page en cours', props: { to: '#', current: true }, slots: { default: 'Artistes accompagné·es' } },
    { title: 'Avec icône', props: { icon: 'close' }, slots: { default: 'Fermer' } },
  ],
} satisfies DsMeta
