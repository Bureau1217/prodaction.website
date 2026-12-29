<template>
  <DsSplitLayout
    open
    narrow="stack"
    panel-label="Message d’erreur"
  >
    <template #rail><SiteRail /></template>
    <template #nav><SiteNav /></template>

    <DsPageHeader
      :title="isNotFound ? 'Page introuvable' : 'Un problème est survenu'"
      :note="`Erreur ${status}`"
      :lead="isNotFound
        ? 'L’adresse a peut-être changé, ou la page n’existe plus. Choisissez une rubrique pour continuer.'
        : 'Le site ne répond pas comme prévu. Réessayez dans quelques instants.'"
    />
    <DsIndexList
      v-if="items.length"
      :items="items"
      readonly
    />

    <template #panel>
      <DsPanelContent :title="hasText(message?.title) ? message.title : 'Oups'">
        <DsRichText
          v-if="hasText(message?.text)"
          :html="message.text"
        />
        <DsButton
          to="/"
          variant="accent"
          width="wide"
          icon="arrow-right"
        >Retour à l’accueil</DsButton>
      </DsPanelContent>
    </template>
  </DsSplitLayout>
</template>

<script lang="ts" setup>
import type { NuxtError } from '#app'
import { KIRBY_ERROR_SLUG } from '#shared/utils/kirby-slugs'
import type { KirbyBlockTextContent } from '#shared/types/kirby-blocks'

/**
 * Page d'erreur du site, servie avec le vrai code HTTP.
 * Le texte du panneau est le premier block « texte » de la page Kirby `error` ;
 * sans réponse de Kirby, la page reste lisible.
 */
const props = defineProps<{
  error: NuxtError
}>()

const status = computed<number>(() => props.error.status ?? 500)
const isNotFound = computed<boolean>(() => status.value === 404)

const { menu } = await useSiteLinks()
const { data: page } = await useKirbyPage(KIRBY_ERROR_SLUG)

const items = computed(() => menu.value.map(link => ({ id: link.to, title: link.label, to: link.to })))

/** Le texte Kirby parle d'une page introuvable : il ne convient qu'à une 404. */
const message = computed<KirbyBlockTextContent | undefined>(() => {
  if (!isNotFound.value) return undefined
  for (const block of page.value?.blocks ?? []) {
    if (block.type === 'text' && !block.isHidden) return block.content
  }
  return undefined
})

await usePageSeo(() => ({
  title: isNotFound.value ? 'Page introuvable' : 'Un problème est survenu',
  noindex: true,
}))
</script>
