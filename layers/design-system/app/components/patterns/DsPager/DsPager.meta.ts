import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsPager',
  tier: 'pattern',
  summary: 'Liens texte vers la fiche précédente, à gauche, et la suivante, à droite. Format étroit uniquement.',
  use: ['Dernier élément du panneau d’une fiche affichée seule : DsSplitLayout le place en bas.'],
  avoid: ['Le format large : la liste reste visible à côté de la fiche.', 'Changer de photo : c’est le rôle de DsMediaViewer.'],
  figma: [],
  examples: [{ title: 'Deux fiches voisines', props: { previous: { label: 'Collectif Vrille', to: '#vrille' }, next: { label: 'Cie Le Pli', to: '#pli' } }, surface: 'panel' }],
} satisfies DsMeta
