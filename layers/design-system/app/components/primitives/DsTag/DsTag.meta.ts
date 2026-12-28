import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsTag',
  tier: 'primitive',
  summary: 'Étiquette non cliquable, en minuscules.',
  use: ['Nommer la photo survolée ou affichée sur l’accueil.'],
  avoid: ['Élément cliquable : utiliser DsPill.'],
  figma: ['1033:2367'],
  examples: [{ title: 'Par défaut', slots: { default: 'Ensemble Oro' }, surface: 'media' }],
} satisfies DsMeta
