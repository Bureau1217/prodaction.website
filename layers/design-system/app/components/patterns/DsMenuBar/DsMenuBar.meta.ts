import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsMenuBar',
  tier: 'pattern',
  summary: 'Barre du format étroit : ouvre ou ferme le menu, et porte l’accès intranet.',
  use: ['Rendue par DsRail en haut de page et par DsMenu sous la liste ; pas d’usage direct.'],
  avoid: ['Le format large : la bande verticale de DsRail la remplace.'],
  figma: ['1092:528'],
  examples: [{ title: 'Fermée', props: { link: { label: 'Intranet', to: '#' } } }, { title: 'Ouverte', props: { open: true, link: { label: 'Intranet', to: '#' } } }],
} satisfies DsMeta
