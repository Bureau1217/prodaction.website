<template>
  <DsSplitLayout class="v-blocks">
    <template #rail><SiteRail /></template>
    <template #nav><SiteNav /></template>

    <DsPageHeader
      v-if="hasText(title)"
      :title="title"
    />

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
  </DsSplitLayout>
</template>

<script lang="ts" setup>
import type { KirbyBlockAny } from '#shared/types/kirby-blocks'

/**
 * Page Kirby : cadre du site, titre, puis un composant par block.
 * Dépendances projet : design system (`Ds*`), `SiteRail`, `SiteNav`, `hasText` (app/utils/kirby.ts).
 */
const props = defineProps<{
  title?: string | null
  blocks: KirbyBlockAny[]
}>()

const visibleBlocks = computed<KirbyBlockAny[]>(() => props.blocks.filter(block => !block.isHidden))
</script>
