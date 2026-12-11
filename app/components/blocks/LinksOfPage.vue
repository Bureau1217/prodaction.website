<template>
  <BlocksBase
    class="v-block-links-of-page"
    :class="`v-block-links-of-page--${content.view}`"
    type="links-of-page"
    :title="content.title"
  >
    <p
      v-if="content.view === 'text'"
      class="v-block-links-of-page__text"
    >
      <template
        v-for="(link, index) in content.links"
        :key="link.uri"
      >
        <NuxtLink
          class="v-block-links-of-page__link g-link"
          :to="kirbyPagePath(link)"
        >{{ link.title }}</NuxtLink><span v-if="index < content.links.length - 1">, </span>
      </template>
    </p>

    <ul
      v-else
      class="v-block-links-of-page__list"
    >
      <li
        v-for="link in content.links"
        :key="link.uri"
        class="v-block-links-of-page__item"
      >
        <NuxtLink
          class="v-block-links-of-page__link g-link"
          :to="kirbyPagePath(link)"
        >{{ link.title }}</NuxtLink>
      </li>
    </ul>

    <NuxtLink
      v-if="content.more"
      class="v-block-links-of-page__more g-button"
      :to="kirbyPagePath(content.more)"
    >{{ content.more.title }}</NuxtLink>
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockLinksOfPageContent } from '#shared/types/kirby-blocks'

/** Vues possibles : `list`, `cards`, `text` (cf. blueprint links-of-page.yml). */
defineProps<{
  content: KirbyBlockLinksOfPageContent
}>()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/_variables.scss' as *;

.v-block-links-of-page__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: $space-sm;
}

.v-block-links-of-page__text {
  margin: 0;
}

.v-block-links-of-page__more {
  align-self: flex-start;
}

// Vue « cartes »
.v-block-links-of-page--cards {
  .v-block-links-of-page__list {
    grid-template-columns: minmax(0, 1fr);
    gap: $space-md;
  }

  .v-block-links-of-page__link {
    display: block;
    height: 100%;
    padding: $space-md;
    border: 1px solid $color-border;
    border-radius: $radius-md;
    background: $color-secondary;
    box-shadow: $shadow-sm;
    text-decoration: none;
    transition: box-shadow $transition-base;

    &:hover {
      box-shadow: $shadow-md;
    }
  }
}

@container block (min-width: 40rem) {
  .v-block-links-of-page--cards .v-block-links-of-page__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container block (min-width: 60rem) {
  .v-block-links-of-page--cards .v-block-links-of-page__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
