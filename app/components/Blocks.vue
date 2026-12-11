<template>
  <article class="v-blocks">
    <h1
      v-if="hasText(title)"
      class="v-blocks__title g-h1"
    >{{ title }}</h1>

    <template
      v-for="block in visibleBlocks"
      :key="block.id"
    >
      <BlocksText
        v-if="block.type === 'text'"
        :content="block.content"
      />
      <BlocksLinksOfPage
        v-else-if="block.type === 'links-of-page'"
        :content="block.content"
      />
      <BlocksListOfEntities
        v-else-if="block.type === 'list-of-entities'"
        :content="block.content"
      />
      <BlocksForm
        v-else-if="block.type === 'form'"
        :content="block.content"
      />
      <BlocksExpenseReportAccess
        v-else-if="block.type === 'expense-report-access'"
        :content="block.content"
      />
    </template>

    <slot />
  </article>
</template>

<script lang="ts" setup>
import type { KirbyBlockAny } from '#shared/types/kirby-blocks'

const props = defineProps<{
  title?: string | null
  blocks: KirbyBlockAny[]
}>()

const visibleBlocks = computed<KirbyBlockAny[]>(() => props.blocks.filter(block => !block.isHidden))
</script>

<style lang="scss" scoped>
@use '~/assets/scss/_variables.scss' as *;

.v-blocks {
  container: blocks / inline-size;
  width: 100%;
  max-width: $content-max-width;
  margin-inline: auto;
  padding: $space-lg $space-md;
}

.v-blocks__title {
  margin: 0 0 $space-lg;
}
</style>
