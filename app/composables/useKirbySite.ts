import type { KirbySite } from '#shared/types/kirby-page'

/** Menu et réglages communs, chargés une seule fois pour toutes les pages. */
export function useKirbySite() {
  return useAsyncData<KirbySite>('kirby-site', () => $fetch<KirbySite>('/api/kirby/site'), { transform: kirbyTexts })
}
