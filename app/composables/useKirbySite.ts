import type { KqlSelect } from '#shared/types/kql'
import type { KirbySite } from '#shared/types/kirby-page'

const SITE_SELECT: KqlSelect = {
  // Le menu est la liste des pages publiées, dans l'ordre du Panel.
  menu: { query: 'site.children.listed', select: { title: true, uri: true } },
  intranet_url: true,
  email: true,
  instagram_url: true,
  linkedin_url: true,
}

/** Menu et réglages communs, chargés une seule fois pour toutes les pages. */
export function useKirbySite() {
  return useAsyncData<KirbySite>('kirby-site', () => $kql<KirbySite>({ query: 'site', select: SITE_SELECT }))
}
