<template>
  <BlocksBase
    type="text"
    :title="content.title"
  >
    <DsRichText
      v-if="hasText(content.text)"
      :html="content.text"
    />
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockTextContent } from '#shared/types/kirby-blocks'

defineProps<{
  content: KirbyBlockTextContent
}>()
</script>
