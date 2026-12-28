import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsLogo',
  tier: 'primitive',
  summary: 'Logo prod’action, avec ou sans signature. Couleur héritée, largeur du parent.',
  use: ['Accueil, pied de colonne, menu étroit, écran de chargement.'],
  avoid: ['Recomposer le logo en texte.', 'Signature sous 160 px de large : passer baseline à false.'],
  figma: ['1033:2317', '1033:1743'],
  examples: [
    { title: 'Avec signature' },
    { title: 'Sans signature', props: { baseline: false } },
  ],
} satisfies DsMeta
