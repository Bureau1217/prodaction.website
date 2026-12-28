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
        :back="entry && hasPhotos ? { label: page.title, to: path } : undefined"
      />
    </template>

    <DsPageHeader
      :title="page.title"
      :note="page.note"
      :lead="page.lead"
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
          :label="`Photos : ${entry.title}`"
        />
        <SiteEntryContent
          :entry="entry"
          :action="action"
          :below-media="photos.length > 0"
          show-title
        />
      </template>
    </template>
  </DsSplitLayout>
</template>

<script lang="ts" setup>
import type { KirbyPage } from '#shared/types/kirby-page'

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
  caption: [
    [entry.value?.title, entry.value?.meta].filter(hasText).join(' — '),
    hasText(photo.credit) ? `Photo © ${photo.credit}` : '',
  ].filter(hasText).join(' · '),
})))
</script>

<style lang="scss" scoped>
.v-template-entry-index__aside { max-width: var(--ds-size-measure); padding: var(--ds-space-stack-l) var(--ds-space-gutter-page); }
</style>
