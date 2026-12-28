import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsDetailList',
  tier: 'pattern',
  summary: 'Paires libellé / valeur sur un panneau.',
  use: ['compact : format, tarif, interlocuteur.', 'comfortable : personnes, adresse, horaires.'],
  avoid: ['Sur fond blanc : les couleurs sont prévues pour surface.panel.', 'Lignes cliquables : utiliser DsIndexList.'],
  figma: ['1033:1912', '1033:2523'],
  examples: [
    { title: 'compact', props: { items: [{ label: 'Format', value: 'Mandat annuel' }, { label: 'Tarif', value: 'Forfait selon le volume' }] }, surface: 'panel' },
    { title: 'comfortable', props: { density: 'comfortable', items: [{ label: 'Fundraising & diffusion', value: 'Sophie Fontaine', isName: true, note: 'sophie.fontaine@prod-action.ch', href: 'mailto:sophie.fontaine@prod-action.ch' }, { label: 'Horaires', value: ['Mardi – jeudi, 9h – 17h', 'Sur rendez-vous'] }] }, surface: 'panel' },
  ],
} satisfies DsMeta
