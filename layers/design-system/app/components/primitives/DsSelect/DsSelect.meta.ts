import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsSelect',
  tier: 'primitive',
  summary: 'Liste déroulante à choix unique, utilisable au clavier.',
  use: ['Choix parmi 4 options ou plus.'],
  avoid: ['Oui / non : utiliser DsCheckbox.', 'Navigation : utiliser DsNav.'],
  figma: ['1033:2464', '1033:2411'],
  examples: [
    { title: 'Vide', props: { label: 'Type de demande', name: 'demo-type', required: true, placeholder: 'Choisir un type de demande', options: [{ value: 'devis', label: 'Demande de devis' }, { value: 'admin', label: 'Administration & comptabilité' }, { value: 'budget', label: 'Budget & recherche de fonds' }] } },
  ],
} satisfies DsMeta
