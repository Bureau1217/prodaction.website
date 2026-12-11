<template>
  <BlocksBase
    class="v-block-list-of-entities"
    type="list-of-entities"
    :title="content.title"
  >
    <ul class="v-block-list-of-entities__list">
      <li
        v-for="(entity, index) in content.entities"
        :key="index"
        class="v-block-list-of-entities__item"
      >
        <NuxtLink
          v-if="entityHref(entity)"
          class="v-block-list-of-entities__link g-link"
          :to="entityHref(entity)"
          :external="!entity.internal_link"
        >{{ entityName(entity) }}</NuxtLink>
        <span v-else>{{ entityName(entity) }}</span>
      </li>
    </ul>
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockListOfEntitiesContent, KirbyEntity } from '#shared/types/kirby-blocks'

defineProps<{
  content: KirbyBlockListOfEntitiesContent
}>()

function entityName(entity: KirbyEntity): string {
  return [entity.firstname, entity.lastname].filter(hasText).join(' ')
}

/** Lien interne prioritaire, sinon lien externe. */
function entityHref(entity: KirbyEntity): string | undefined {
  if (entity.internal_link) return kirbyPagePath(entity.internal_link)
  if (hasText(entity.external_link)) return entity.external_link
  return undefined
}
</script>

<style lang="scss" scoped>
@use '~/assets/scss/_variables.scss' as *;

.v-block-list-of-entities__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: $space-sm $space-lg;
}

@container block (min-width: 40rem) {
  .v-block-list-of-entities__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@container block (min-width: 60rem) {
  .v-block-list-of-entities__list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
