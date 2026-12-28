import type { DsMeta } from '../../../design-system/meta.ts'

export default {
  name: 'DsCookieBanner',
  tier: 'pattern',
  summary: 'Bandeau de consentement. Accepter et refuser ont le même poids.',
  use: ['Slot banner de DsStageLayout ou DsSplitLayout.'],
  avoid: ['Autres messages système.'],
  figma: ['1033:2387', '885:82'],
  examples: [{ title: 'Par défaut' }],
} satisfies DsMeta
