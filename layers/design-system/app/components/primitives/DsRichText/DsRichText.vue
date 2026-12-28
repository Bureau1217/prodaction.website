<template>
  <div
    class="v-ds-rich-text g-ds-body"
    v-html="html"
  />
</template>

<script lang="ts" setup>
defineProps<{
  /** HTML de confiance produit par le champ `writer` de Kirby. Jamais une saisie de visiteur. */
  html: string
}>()
</script>

<style lang="scss" scoped>
.v-ds-rich-text {
  max-width: var(--ds-size-measure);

  :deep(> * + *) { margin-block-start: var(--ds-space-stack-m); }
  :deep(:is(h3, h4, h5, h6)) { font: inherit; font-weight: 500; } // ds-allow: titres internes du champ writer
  :deep(a) { color: inherit; text-underline-offset: 0.2em; }
  :deep(strong) { font-weight: 500; } // ds-allow: gras saisi dans le Panel
}
</style>
