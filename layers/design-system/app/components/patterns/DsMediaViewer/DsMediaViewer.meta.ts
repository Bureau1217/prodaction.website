import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsMediaViewer',
  tier: 'pattern',
  summary: 'Photo légendée en tête de panneau, avec précédent et suivant.',
  use: ['Photos d’une compagnie ou d’une personne. Une seule photo : les flèches disparaissent.'],
  avoid: ['Photos plein écran de l’accueil : utiliser DsStageLayout.'],
  figma: ['1033:1800', '1033:2119'],
  examples: [],
} satisfies DsMeta
