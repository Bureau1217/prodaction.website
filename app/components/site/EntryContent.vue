<template>
  <DsPanelContent
    :title="showTitle ? entry.title : undefined"
    :below-media="belowMedia"
    :hint="belowMedia && hasText(entry.text) ? 'Défiler pour lire la suite' : undefined"
  >
    <DsRichText
      v-if="hasText(entry.text)"
      :html="entry.text"
    />
    <DsDetailList
      v-if="entry.details.length"
      :items="entry.details"
    />
    <DsButton
      v-if="action"
      :to="action.to"
      variant="accent"
      width="wide"
      icon="arrow-right"
    >{{ action.label }}</DsButton>
  </DsPanelContent>
</template>

<script lang="ts" setup>
import type { KirbyEntry } from '#shared/types/kirby-page'

/** Contenu d'une fiche, dans le panneau ou déplié sous sa ligne. */
defineProps<{
  entry: KirbyEntry
  showTitle?: boolean
  belowMedia?: boolean
  action?: { label: string, to: string }
}>()
</script>
