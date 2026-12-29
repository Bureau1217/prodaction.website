<template>
  <header class="v-ds-page-header">
    <div class="v-ds-page-header__top">
      <DsText
        variant="title-page"
        :as="titleAs"
        tone="primary"
      >{{ title }}</DsText>
      <DsText
        v-if="note"
        class="v-ds-page-header__note"
        variant="meta"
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
withDefaults(defineProps<{
  title: string
  /** `p` quand le h1 de la page est ailleurs, ex. la fiche ouverte dans le panneau. */
  titleAs?: 'h1' | 'p'
  /** Précision courte : à droite en format large, sous le titre en format étroit. */
  note?: string
  /** Chapeau. Masqué en format étroit, comme dans la maquette. */
  lead?: string
}>(), { titleAs: 'h1' })
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;
@use '../../../assets/scss/type.generated' as type;

.v-ds-page-header {
  padding: var(--ds-space-stack-m) var(--ds-space-gutter-page);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
}

.v-ds-page-header__top { display: grid; gap: var(--ds-space-stack-s); }
.v-ds-page-header__lead { display: none; max-width: var(--ds-size-measure); }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-page-header { padding-block-start: var(--ds-space-stack-l); }
  .v-ds-page-header__top { display: flex; align-items: end; justify-content: space-between; gap: var(--ds-space-inline-l); }
  .v-ds-page-header__note { max-width: 24ch; text-align: end; text-wrap: balance; @include type.label; }
  .v-ds-page-header__lead { display: block; margin-block-start: var(--ds-space-stack-s); }
}
</style>
