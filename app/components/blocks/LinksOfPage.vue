<template>
  <BlocksBase
    type="links-of-page"
    :title="content.title"
    :flush="content.view !== 'text'"
  >
    <DsText v-if="content.view === 'text'">
      <template
        v-for="(link, index) in content.links"
        :key="link.uri"
      >
        <NuxtLink
          class="v-block-links-of-page__link"
          :to="kirbyPagePath(link)"
        >{{ link.title }}</NuxtLink><span v-if="index < content.links.length - 1">, </span>
      </template>
    </DsText>

    <DsIndexList
      v-else
      :items="items"
    />

    <div
      v-if="content.more"
      class="v-block-links-of-page__more"
    >
      <DsButton
        :to="kirbyPagePath(content.more)"
        variant="outline"
        size="m"
        icon="arrow-right"
      >{{ content.more.title }}</DsButton>
    </div>
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockLinksOfPageContent } from '#shared/types/kirby-blocks'

/**
 * Vues du blueprint links-of-page.yml : `text` en ligne, `list` et `cards` en lignes d'index
 * (la maquette ne prévoit pas de cartes).
 */
const props = defineProps<{
  content: KirbyBlockLinksOfPageContent
}>()

const items = computed(() => props.content.links.map(link => ({ id: link.uri, title: link.title, to: kirbyPagePath(link) })))
</script>

<style lang="scss" scoped>
.v-block-links-of-page__link { color: inherit; text-underline-offset: 0.2em; }
.v-block-links-of-page__more { padding: var(--ds-space-stack-m) 0 0; }
.v-block-base--flush .v-block-links-of-page__more { padding: var(--ds-space-stack-m) var(--ds-space-gutter-page) var(--ds-space-stack-l); }
</style>
