import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsCheckbox',
  tier: 'primitive',
  summary: 'Case à cocher sur une ligne.',
  use: ['Consentement, option unique.'],
  avoid: ['Choix parmi plusieurs : utiliser DsSelect.'],
  figma: ['1033:2456'],
  examples: [
    { title: 'Vide', props: { name: 'demo-accord' }, slots: { default: 'J’accepte que mes données soient utilisées pour répondre à ma demande' } },
    { title: 'Cochée', props: { name: 'demo-accord-2', modelValue: true }, slots: { default: 'J’accepte que mes données soient utilisées pour répondre à ma demande' } },
  ],
} satisfies DsMeta
