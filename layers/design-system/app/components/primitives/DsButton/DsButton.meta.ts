import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsButton',
  tier: 'primitive',
  summary: 'Bouton ou lien d’action.',
  use: ['Déclencher une action ou mener à l’étape suivante.', 'Une seule action primary par écran.'],
  avoid: ['Navigation principale : utiliser DsPill dans DsNav.', 'Icône seule : utiliser DsIconButton.'],
  figma: ['1033:1928', '1033:2459', '1033:2537', '1033:2389'],
  examples: [
    { title: 'primary xl fill', props: { variant: 'primary', size: 'xl', width: 'fill', icon: 'arrow-right' }, slots: { default: 'Envoyer la demande' } },
    { title: 'accent l wide', props: { variant: 'accent', width: 'wide', icon: 'arrow-right' }, slots: { default: 'Demander un devis' }, surface: 'panel' },
    { title: 'outline m', props: { variant: 'outline', size: 'm', icon: 'arrow-right' }, slots: { default: 'Accéder à l’intranet' } },
    { title: 'neutral m', props: { variant: 'neutral', size: 'm' }, slots: { default: 'Tout accepter' }, surface: 'panel' },
    { title: 'disabled', props: { disabled: true }, slots: { default: 'Envoi en cours' } },
  ],
} satisfies DsMeta
