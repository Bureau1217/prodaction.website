import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsForm',
  tier: 'pattern',
  summary: 'Conteneur de champs avec bouton d’envoi et message de résultat.',
  use: ['Obligatoire autour des champs : il fournit le conteneur ds-form qui les met en colonnes.', 'Deux champs courts côte à côte en format étroit : les entourer de `<div class="v-ds-form__pair">`.'],
  avoid: ['Y écrire la logique d’envoi : elle va dans un composable du projet.'],
  figma: ['1033:2411'],
  examples: [],
} satisfies DsMeta
