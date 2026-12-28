<template>
  <header class="v-ds-page-header">
    <div class="v-ds-page-header__top">
      <DsText
        variant="title-page"
        as="h1"
        tone="primary"
      >{{ title }}</DsText>
      <DsText
        v-if="note"
        class="v-ds-page-header__note"
        variant="label"
        tone="muted"
      >{{ note }}</DsText>
    </div>
    <DsText
      v-if="lead"
      class="v-ds-page-header__lead"
      variant="lead"
      tone="muted"
    >{{ lead }}</DsText>
  </header>
</template>

<script lang="ts" setup>
defineProps<{
  title: string
  /** Précision courte : à droite en format large, sous le titre en format étroit. */
  note?: string
  /** Chapeau. Masqué en format étroit, comme dans la maquette. */
  lead?: string
}>()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-page-header {
  padding: var(--ds-space-stack-l) var(--ds-space-gutter-page) var(--ds-space-stack-m);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
}

.v-ds-page-header__top { display: grid; gap: var(--ds-space-stack-s); }
.v-ds-page-header__lead { display: none; max-width: var(--ds-size-measure); }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-page-header__top { display: flex; align-items: end; justify-content: space-between; gap: var(--ds-space-inline-l); }
  .v-ds-page-header__note { max-width: 24ch; text-align: end; text-wrap: balance; }
  .v-ds-page-header__lead { display: block; margin-block-start: var(--ds-space-stack-s); }
}
</style>
