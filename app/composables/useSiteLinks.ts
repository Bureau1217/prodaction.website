import type { DsLink, DsSocialLink } from '../../layers/design-system/app/types/ds'
import { KIRBY_HOME_SLUG } from '#shared/utils/kirby-slugs'

/** `shortLabel` : nom court pour la pastille en format étroit. */
export type SiteMenuLink = DsLink & { shortLabel?: string }

/** L'intranet n'est pas géré par Kirby : page `app/pages/intranet.vue`. */
const INTRANET: DsLink = { label: 'Intranet', to: '/intranet' }

/** Réglages Kirby convertis pour les composants du design system. Un lien vide n'est pas affiché. */
export async function useSiteLinks() {
  const { data: site } = await useKirbySite()

  /** Menu du Panel, accueil compris : format étroit. */
  const fullMenu = computed<SiteMenuLink[]>(() => (site.value?.menu ?? [])
    .map(page => ({ label: page.title, shortLabel: page.short_title || undefined, to: kirbyPagePath(page) })))
  /** Sans l'accueil : en format large, c'est le logo qui y mène. */
  const homePath = kirbyPagePath({ uri: KIRBY_HOME_SLUG })
  const menu = computed<SiteMenuLink[]>(() => fullMenu.value.filter(link => link.to !== homePath))
  const social = computed<DsSocialLink[]>(() => {
    const links: DsSocialLink[] = [
      { icon: 'at', label: 'Écrire un e-mail', to: hasText(site.value?.email) ? `mailto:${site.value.email}` : '' },
      { icon: 'instagram', label: 'Instagram', to: site.value?.instagram_url ?? '' },
      { icon: 'linkedin', label: 'LinkedIn', to: site.value?.linkedin_url ?? '' },
    ]
    return links.filter(link => hasText(link.to))
  })

  return { menu, fullMenu, intranet: INTRANET, social }
}
