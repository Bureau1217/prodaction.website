<template>
  <DsSplitLayout
    :open="Boolean(entry)"
    :narrow="entry && hasPhotos ? 'panel' : 'index'"
    :panel-label="entry?.title"
  >
    <template #rail><SiteRail /></template>
    <template #nav>
      <SiteNav
        :current="path"
        :back="entry && hasPhotos ? { label: page.short_title || page.title, to: path } : undefined"
      />
    </template>

    <DsPageHeader
      :title="page.title"
      :note="page.note"
      :lead="page.lead"
      :title-as="isEntryPage ? 'p' : 'h1'"
    />
    <DsIndexList
      :model-value="entrySlug"
      :items="items"
    >
      <template
        v-if="!hasPhotos"
        #detail
      >
        <SiteEntryContent
          v-if="entry"
          :entry="entry"
          :action="action"
        />
      </template>
    </DsIndexList>
    <DsText
      v-if="hasText(page.aside)"
      class="v-template-entry-index__aside"
      variant="lead"
      tone="muted"
    >{{ page.aside }}</DsText>

    <template #panel>
      <template v-if="entry">
        <DsMediaViewer
          v-if="photos.length"
          :key="entry.slug"
          :items="photos"
          :label="`Photos : ${entry.title}`"
        />
        <SiteEntryContent
          :entry="entry"
          :action="action"
          :below-media="photos.length > 0"
          :title-as="isEntryPage ? 'h1' : 'h2'"
          show-title
        />
        <DsPager
          v-if="neighbours"
          v-bind="neighbours"
        />
      </template>
    </template>
  </DsSplitLayout>
</template>

<script lang="ts" setup>
import type { KirbyEntry, KirbyPage } from '#shared/types/kirby-page'
import type { DsLink } from '../../../layers/design-system/app/types/ds'

/**
 * Page à index (blueprint pages/index.yml) : services, artistes, à propos.
 * En format étroit, une page dont les fiches ont des photos ouvre chaque fiche en plein écran ;
 * sinon la fiche se déplie sous sa ligne.
 */
const props = defineProps<{
  page: KirbyPage
  /** Fiche ouverte, vide si aucune. */
  entrySlug: string
}>()

const path = computed(() => kirbyPagePath(props.page))
const entry = computed(() => props.page.entries.find(item => item.slug === props.entrySlug))
const hasPhotos = computed(() => props.page.entries.some(item => item.photos.length > 0))

/**
 * Une fiche avec photos est une page à part : son nom porte le h1. Une fiche dépliée en
 * accordéon reste une partie de l'index : le h1 est le titre de la page, visible partout.
 */
const isEntryPage = computed(() => Boolean(entry.value) && hasPhotos.value)

/** Fiches voisines, dans l'ordre de l'index et en boucle. */
const neighbours = computed(() => {
  const { entries } = props.page
  const index = entries.findIndex(item => item.slug === props.entrySlug)
  const previous = entries.at(index - 1)
  const next = entries[(index + 1) % entries.length]
  if (!hasPhotos.value || entries.length < 2 || index < 0 || !previous || !next) return undefined

  const link = (item: KirbyEntry): DsLink => ({ label: item.title, to: `${path.value}/${item.slug}` })
  return { previous: link(previous), next: link(next) }
})

/** La ligne ouverte mène à l'index : un second clic la referme. */
const items = computed(() => props.page.entries.map(item => ({
  id: item.slug,
  title: item.title,
  meta: item.meta,
  to: item.slug === props.entrySlug ? path.value : `${path.value}/${item.slug}`,
})))

// Une fiche avec photos remplace l'index en format étroit : elle s'affiche depuis le haut.
watch(() => props.entrySlug, () => {
  if (hasPhotos.value) window.scrollTo(0, 0)
}, { flush: 'post' })

const action = computed(() => props.page.cta_page && hasText(props.page.cta_label)
  ? { label: props.page.cta_label, to: kirbyPagePath(props.page.cta_page) }
  : undefined)

const photos = computed(() => (entry.value?.photos ?? []).map(photo => ({
  src: photo.url,
  alt: photo.alt,
  focus: photo.focus || undefined,
  caption: [entry.value?.title, entry.value?.meta].filter(hasText).join('\u00A0- '),
  credit: hasText(photo.credit) ? `Photo\u00A0©\u00A0${photo.credit}` : undefined,
})))
</script>

<style lang="scss" scoped>
.v-template-entry-index__aside { max-width: var(--ds-size-measure); padding: var(--ds-space-stack-l) var(--ds-space-gutter-page); }
</style>
