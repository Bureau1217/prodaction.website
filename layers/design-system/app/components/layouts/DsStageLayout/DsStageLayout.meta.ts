import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsStageLayout',
  tier: 'layout',
  summary: 'Accueil plein écran : photos, logo, étiquette du curseur.',
  use: ['Page d’accueil uniquement.'],
  avoid: ['Toute page avec du texte à lire.'],
  figma: ['1033:2316', '885:82'],
  examples: [],
} satisfies DsMeta
