<template>
  <BlocksBase
    class="v-block-form"
    type="form"
    :title="content.title"
  >
    <slot />
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockFormContent } from '#shared/types/kirby-blocks'

defineProps<{
  content: KirbyBlockFormContent
}>()
</script>
