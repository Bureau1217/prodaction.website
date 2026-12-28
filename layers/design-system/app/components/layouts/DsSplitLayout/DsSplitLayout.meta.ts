import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsSplitLayout',
  tier: 'layout',
  summary: 'Écran partagé : index à gauche, bande, panneau à droite.',
  use: ['Toutes les pages sauf l’accueil.'],
  avoid: ['Accueil : utiliser DsStageLayout.', 'L’imbriquer dans un autre layout.'],
  figma: ['1033:1700', '1033:1811', '1033:1932', '1033:2396'],
  examples: [],
} satisfies DsMeta
