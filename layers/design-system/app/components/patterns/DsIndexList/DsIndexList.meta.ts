import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsIndexList',
  tier: 'pattern',
  summary: 'Liste de lignes sélectionnables : le motif central du site.',
  use: ['Services, artistes, équipe : tout index qui ouvre un détail.', 'readonly : liste de noms dont certains n’ont pas de lien.', 'Slot detail : accordéon en format étroit. Sans slot : la ligne mène à une page.'],
  avoid: ['Paires libellé / valeur : utiliser DsDetailList.'],
  figma: ['1033:1717', '1033:1828', '885:275', '885:368'],
  examples: [
    { title: 'Ligne active', props: { modelValue: 'oro', items: [{ id: 'aubes', title: 'Compagnie des Aubes', meta: 'Théâtre — Genève' }, { id: 'oro', title: 'Ensemble Oro', meta: 'Musique — Genève' }, { id: 'pli', title: 'Cie Le Pli', meta: 'Théâtre d’objet — Fribourg' }] } },
    { title: 'readonly', props: { readonly: true, items: [{ id: 'a', title: 'Avec lien', to: '#a' }, { id: 'b', title: 'Sans lien' }] } },
  ],
} satisfies DsMeta
