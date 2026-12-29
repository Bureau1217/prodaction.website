<template>
  <div
    v-if="page"
    class="v-index"
  >
    <TemplatesHome
      v-if="page.slides.some(slide => slide.photo)"
      :page="page"
    />
    <TemplatesEntryIndex
      v-else-if="page.intendedTemplate === 'index'"
      :page="page"
      :entry-slug="entrySlug"
    />
    <TemplatesContact
      v-else-if="page.intendedTemplate === 'contact'"
      :page="page"
    />
    <Blocks
      v-else
      :title="page.title"
      :blocks="page.blocks"
    />
  </div>
</template>

<script lang="ts" setup>
import { KIRBY_ERROR_SLUG, KIRBY_HOME_SLUG } from '#shared/utils/kirby-slugs'

// `/services/diffusion` ouvre la fiche « diffusion » dans la page « services » : même page,
// même clé, donc le panneau s'ouvre sans recharger l'index.
definePageMeta({
  // Slugs Kirby uniquement : un fichier (`/favicon.ico`) n'est pas une page.
  path: '/:slug([\\w-]+)?/:entry([\\w-]+)?',
  // Ouvrir une fiche ne fait pas remonter la page (accordéon en format étroit).
  scrollToTop: (to, from) => to.params.slug !== from.params.slug,
  key: route => `page:${String(route.params.slug ?? '')}`,
})

const route = useRoute()

const slug = computed<string>(() => String(('slug' in route.params && route.params.slug) || KIRBY_HOME_SLUG))

/** Fiche ouverte dans une page à index, vide si aucune. */
const entrySlug = computed<string>(() => 'entry' in route.params ? String(route.params.entry ?? '') : '')

const { data: page, error } = await useKirbyPage(slug)

/** `/services/inconnu` : la page existe, pas la fiche. */
function isUnknownEntry(): boolean {
  return entrySlug.value !== '' && !page.value?.entries.some(entry => entry.slug === entrySlug.value)
}

if (error.value || !page.value || slug.value === KIRBY_ERROR_SLUG || isUnknownEntry()) {
  // `app/error.vue` s'affiche avec le vrai code HTTP, sans changer l'adresse.
  throw createError({
    status: error.value ? 500 : 404,
    statusText: error.value ? 'Kirby ne répond pas' : 'Page introuvable',
    fatal: true,
  })
}

// `/home` et `/` montrent la même page : une seule adresse.
if (route.path.replace(/\/+$/, '') === `/${KIRBY_HOME_SLUG}`) await navigateTo('/', { redirectCode: 301 })

/** Fiche ouverte : elle a sa propre adresse, donc son propre titre et sa propre description. */
const entry = computed(() => page.value?.entries.find(item => item.slug === entrySlug.value))

await usePageSeo(() => {
  const current = page.value
  if (entry.value) {
    return {
      title: entry.value.title,
      // Fiche sans texte : nom et méta, complétés par la description de la page.
      description: metaDescription(
        entry.value.description,
        entry.value.text,
        `${[entry.value.title, entry.value.meta].filter(hasText).join(', ')}. ${current?.description ?? ''}`,
      ),
      image: entry.value.share_image?.url,
    }
  }
  return {
    title: slug.value === KIRBY_HOME_SLUG ? undefined : current?.title,
    description: metaDescription(current?.description, current?.lead),
  }
})
</script>
