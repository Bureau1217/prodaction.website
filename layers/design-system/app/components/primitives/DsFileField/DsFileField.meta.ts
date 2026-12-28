import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsFileField',
  tier: 'primitive',
  summary: 'Ajout d’une pièce jointe.',
  use: ['Un seul fichier par champ.'],
  avoid: ['Plusieurs fichiers : non prévu par la maquette.'],
  figma: ['1033:2452'],
  examples: [{ title: 'Vide', props: { label: 'Pièce jointe', name: 'demo-fichier', placeholder: 'Ajouter un dossier (PDF, 10 Mo max.)', accept: '.pdf' } }],
} satisfies DsMeta
