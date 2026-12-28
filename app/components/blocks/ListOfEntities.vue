<template>
  <BlocksBase
    v-if="items.length"
    type="list-of-entities"
    :title="content.title"
    flush
  >
    <DsIndexList
      :items="items"
      readonly
    />
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockListOfEntitiesContent, KirbyEntity } from '#shared/types/kirby-blocks'

const props = defineProps<{
  content: KirbyBlockListOfEntitiesContent
}>()

/** Les entrées sans nom (ligne laissée vide dans le Panel) sont ignorées. */
const items = computed(() => props.content.entities
  .map((entity, index) => ({ id: String(index), title: entityName(entity), to: entityHref(entity) }))
  .filter(item => hasText(item.title)))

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
