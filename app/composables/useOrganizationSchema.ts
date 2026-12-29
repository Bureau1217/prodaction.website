/** Données structurées de l'organisation (schema.org), à appeler sur l'accueil uniquement. */
export async function useOrganizationSchema() {
  // Attendu à la fin : après un `await`, un composable n'a plus accès au contexte Nuxt.
  const request = useKirbySite()
  const { data: site } = request
  const origin = useSiteOrigin()

  useHead({
    script: [{
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        'name': site.value?.title,
        'description': site.value?.description || undefined,
        'url': `${origin}/`,
        'email': site.value?.email || undefined,
        'sameAs': [site.value?.instagram_url, site.value?.linkedin_url].filter(hasText),
      }).replace(/</g, '\\u003C'),
    }],
  })

  await request
}
