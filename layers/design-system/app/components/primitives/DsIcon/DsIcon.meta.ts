import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsIcon',
  tier: 'primitive',
  summary: 'Icône décorative, couleur héritée.',
  use: ['Accompagner un texte ou un bouton déjà étiqueté.'],
  avoid: ['Icône cliquable : utiliser DsIconButton.', 'SVG en ligne dans un composant : ajouter le tracé dans app/design-system/icons.ts.'],
  figma: ['1033:1782', '1033:1804', '1033:1805'],
  examples: (['arrow-right', 'arrow-left', 'arrow-down', 'chevron-left', 'chevron-right', 'close', 'plus', 'minus', 'caret-down', 'dot', 'at', 'instagram', 'linkedin'] as const)
    .map(name => ({ title: name, props: { name, size: 'm' } })),
} satisfies DsMeta
