import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsField',
  tier: 'primitive',
  summary: 'Habillage d’un champ : libellé, contrôle, erreur. Empilé puis en deux colonnes.',
  use: ['Construire un nouveau type de champ.'],
  avoid: ['Champ texte : DsTextField. Liste : DsSelect. Fichier : DsFileField.'],
  figma: ['1033:2412'],
  examples: [{ title: 'Avec erreur', props: { label: 'E-mail', required: true, error: 'Adresse incomplète' }, slots: { default: 'nom@' } }],
} satisfies DsMeta
