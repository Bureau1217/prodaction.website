import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsTextField',
  tier: 'primitive',
  summary: 'Champ texte sur une ou plusieurs lignes.',
  use: ['Nom, structure, e-mail, téléphone, message.'],
  avoid: ['Choix dans une liste : utiliser DsSelect.'],
  figma: ['1033:2412', '1033:2416', '1033:2428'],
  examples: [
    { title: 'Rempli', props: { label: 'Nom, prénom', name: 'demo-nom', modelValue: 'Marie Dupont' } },
    { title: 'Vide', props: { label: 'E-mail', name: 'demo-email', type: 'email', placeholder: 'nom@exemple.ch' } },
    { title: 'multiline', props: { label: 'Message', name: 'demo-message', multiline: true, placeholder: 'Quelques mots sur votre projet' } },
    { title: 'Erreur', props: { label: 'E-mail', name: 'demo-erreur', modelValue: 'marie@', error: 'Indiquez une adresse complète, par exemple nom@exemple.ch' } },
  ],
} satisfies DsMeta
