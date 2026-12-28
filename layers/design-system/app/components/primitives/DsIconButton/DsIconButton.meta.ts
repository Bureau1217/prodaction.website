import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsIconButton',
  tier: 'primitive',
  summary: 'Bouton ou lien réduit à une icône.',
  use: ['Réseaux sociaux (solid).', 'Précédent et suivant sur une photo (bare).'],
  avoid: ['Quand un texte tient dans la place disponible : utiliser DsButton.'],
  figma: ['1033:1783', '1033:1804'],
  examples: [
    { title: 'solid', props: { icon: 'instagram', label: 'Instagram', to: '#' }, surface: 'rail' },
    { title: 'bare', props: { icon: 'chevron-right', label: 'Photo suivante', variant: 'bare' }, surface: 'media' },
  ],
} satisfies DsMeta
