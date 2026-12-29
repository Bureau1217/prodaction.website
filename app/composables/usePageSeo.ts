import type { MaybeRefOrGetter } from 'vue'

export interface PageSeo {
  /** Titre de la page, sans le nom du site. Vide : le nom du site et sa signature. */
  title?: string
  description?: string
  /** Image de partage, adresse absolue. */
  image?: string
  /** Page à ne pas référencer. */
  noindex?: boolean
}

const TAGLINE = 'Bureau de gestion culturelle'

/**
 * Balises de référencement d'une page : titre, description, adresse canonique, partage.
 * Dépendances projet : `useKirbySite` pour le nom, la description et l'image par défaut.
 */
export async function usePageSeo(page: MaybeRefOrGetter<PageSeo>) {
  // Attendu à la fin : après un `await`, un composable n'a plus accès au contexte Nuxt.
  const request = useKirbySite()
  const { data: site } = request
  const route = useRoute()
  const origin = useSiteOrigin()

  const seo = computed<PageSeo>(() => toValue(page))
  const siteName = computed<string>(() => site.value?.title || 'prod’action')
  const title = computed<string>(() => hasText(seo.value.title)
    ? `${seo.value.title} - ${siteName.value}`
    : `${siteName.value} - ${TAGLINE}`)
  const description = computed<string | undefined>(() => metaDescription(seo.value.description, site.value?.description))
  const image = computed<string | undefined>(() => seo.value.image || site.value?.share_image?.url)
  const url = computed<string>(() => `${origin}${route.path === '/' ? '/' : route.path.replace(/\/+$/, '')}`)

  useSeoMeta({
    title,
    description,
    robots: () => seo.value.noindex ? 'noindex, nofollow' : 'index, follow',
    ogType: 'website',
    ogLocale: 'fr_CH',
    ogSiteName: siteName,
    ogTitle: title,
    ogDescription: description,
    ogUrl: url,
    ogImage: image,
    // Format du preset Kirby `share`.
    ogImageWidth: () => image.value ? 1200 : undefined,
    ogImageHeight: () => image.value ? 630 : undefined,
    twitterCard: () => image.value ? 'summary_large_image' : 'summary',
  })

  useHead({
    link: () => seo.value.noindex ? [] : [{ rel: 'canonical', href: url.value }],
  })

  await request
}

/** Origine publique du site, sans slash final : NUXT_PUBLIC_SITE_URL, sinon celle de la requête. */
export function useSiteOrigin(): string {
  return (useRuntimeConfig().public.siteUrl || useRequestURL().origin).replace(/\/+$/, '')
}
