import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsRichText',
  tier: 'primitive',
  summary: 'HTML riche du champ writer de Kirby, avec la typographie du système.',
  use: ['Contenu éditorial saisi dans le Panel.'],
  avoid: ['Texte simple : utiliser DsText.', 'Contenu saisi par un visiteur : risque d’injection.'],
  figma: ['1033:1808'],
  examples: [
    { title: 'Par défaut', props: { html: '<p>Tenue des comptes <strong>tout au long</strong> de l’année.</p><p>Voir <a href="#">nos tarifs</a>.</p>' } },
  ],
} satisfies DsMeta
