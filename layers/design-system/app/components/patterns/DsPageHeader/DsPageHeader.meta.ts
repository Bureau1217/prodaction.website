import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsPageHeader',
  tier: 'pattern',
  summary: 'En-tête de page : titre, précision, chapeau, filet fort.',
  use: ['Une fois par page, en tête de la colonne d’index. Porte le h1.'],
  avoid: ['Titre du panneau : utiliser DsPanelContent.'],
  figma: ['1033:1712', '1033:1715', '1033:2408'],
  examples: [
    { title: 'Complet', props: { title: 'Services', note: 'Tarifs indicatifs, offre sur demande', lead: 'Administration, finances, recherche de fonds, diffusion : nous accompagnons les compagnies à chaque étape de leurs projets.' } },
    { title: 'Sans chapeau', props: { title: 'Contact', note: 'Réponse sous 3 jours ouvrables' } },
  ],
} satisfies DsMeta
