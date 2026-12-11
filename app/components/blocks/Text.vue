<template>
  <BlocksBase
    class="v-block-text"
    type="text"
    :title="content.title"
  >
    <div
      v-if="hasText(content.text)"
      class="v-block-text__text g-text"
      v-html="content.text"
    />
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockTextContent } from '#shared/types/kirby-blocks'

defineProps<{
  content: KirbyBlockTextContent
}>()
</script>

<style lang="scss" scoped>
.v-block-text__text {
  max-width: 65ch;
}
</style>
