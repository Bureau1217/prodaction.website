import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsText',
  tier: 'primitive',
  summary: 'Texte stylé. Seul moyen d’appliquer un style typographique.',
  use: ['Tout texte affiché : titre, chapeau, libellé, méta.'],
  avoid: ['HTML riche venant de Kirby : utiliser DsRichText.', 'Régler font-size ou font-weight en CSS : ajouter un style dans tokens/typography.tokens.json.'],
  figma: ['1033:1713', '1033:1716', '1033:1714'],
  examples: [
    { title: 'title-page', props: { variant: 'title-page', as: 'h2' }, slots: { default: 'Artistes accompagné·es' } },
    { title: 'title-panel', props: { variant: 'title-panel' }, slots: { default: 'Comptabilité & bouclement' } },
    { title: 'title-item', props: { variant: 'title-item' }, slots: { default: 'Sophie Fontaine' } },
    { title: 'title-detail', props: { variant: 'title-detail' }, slots: { default: 'Mardi - jeudi, 9h - 17h' } },
    { title: 'row', props: { variant: 'row' }, slots: { default: 'Compagnie des Aubes' } },
    { title: 'lead', props: { variant: 'lead', tone: 'muted' }, slots: { default: 'Les compagnies, collectifs et artistes que nous accompagnons au quotidien.' } },
    { title: 'body', props: { variant: 'body' }, slots: { default: 'Tenue des comptes tout au long de l’année, bouclement et préparation de la révision.' } },
    { title: 'button', props: { variant: 'button' }, slots: { default: 'Envoyer la demande' } },
    { title: 'label', props: { variant: 'label' }, slots: { default: 'Type de demande' } },
    { title: 'meta', props: { variant: 'meta', tone: 'muted' }, slots: { default: 'Théâtre - Genève' } },
    { title: 'data', props: { variant: 'data' }, slots: { default: 'lino.eden@prod-action.ch' } },
  ],
} satisfies DsMeta
