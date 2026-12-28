import type { DsLink, DsSocialLink } from '../../layers/design-system/app/types/ds'

/** Réglages Kirby convertis pour les composants du design system. Un lien vide n'est pas affiché. */
export async function useSiteLinks() {
  const { data: site } = await useKirbySite()

  const menu = computed<DsLink[]>(() => (site.value?.menu ?? []).map(page => ({ label: page.title, to: kirbyPagePath(page) })))
  const intranet = computed<DsLink | undefined>(() => hasText(site.value?.intranet_url)
    ? { label: 'Intranet', to: site.value.intranet_url }
    : undefined)
  const social = computed<DsSocialLink[]>(() => {
    const links: DsSocialLink[] = [
      { icon: 'at', label: 'Écrire un e-mail', to: hasText(site.value?.email) ? `mailto:${site.value.email}` : '' },
      { icon: 'instagram', label: 'Instagram', to: site.value?.instagram_url ?? '' },
      { icon: 'linkedin', label: 'LinkedIn', to: site.value?.linkedin_url ?? '' },
    ]
    return links.filter(link => hasText(link.to))
  })

  return { menu, intranet, social }
}
