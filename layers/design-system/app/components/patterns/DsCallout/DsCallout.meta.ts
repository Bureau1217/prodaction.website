import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsCallout',
  tier: 'pattern',
  summary: 'Encart blanc posé sur un panneau, avec une action.',
  use: ['Orienter un public précis, ex. vers l’intranet.'],
  avoid: ['Message d’erreur ou de succès.', 'Plus d’un encart par panneau.'],
  figma: ['1033:2534'],
  examples: [{ title: 'Par défaut', props: { title: 'Vous êtes accompagné·e ?', text: 'Vos notes de frais et documents passent par l’intranet.' }, surface: 'panel' }],
} satisfies DsMeta
