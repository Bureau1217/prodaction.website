import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsPanelContent',
  tier: 'pattern',
  summary: 'Contenu d’un panneau : titre, puis texte, liste et action empilés.',
  use: ['Tout contenu du slot panel, et le slot detail de DsIndexList.'],
  avoid: ['Coordonnées pleine largeur : DsDetailList comfortable, directement dans le panneau.'],
  figma: ['1033:1908', '1033:1806'],
  examples: [{ title: 'Sans photo', props: { title: 'Diffusion' }, slots: { default: 'Repérage des lieux, envoi des dossiers et suivi des programmateur·rices.' }, surface: 'panel' }],
} satisfies DsMeta
