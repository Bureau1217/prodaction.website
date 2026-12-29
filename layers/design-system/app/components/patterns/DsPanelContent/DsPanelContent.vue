<template>
  <div
    class="v-ds-panel-content"
    :class="{ 'v-ds-panel-content--below-media': belowMedia }"
  >
    <div
      v-if="title"
      class="v-ds-panel-content__top"
    >
      <DsText
        :variant="belowMedia ? 'title-item' : 'title-panel'"
        :as="titleAs"
      >{{ title }}</DsText>
      <DsText
        v-if="hint"
        class="v-ds-panel-content__hint"
        variant="meta"
        tone="label"
      ><DsIcon name="arrow-down" />{{ hint }}</DsText>
    </div>
    <slot />
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  /** Facultatif dans le slot `detail` de DsIndexList : la ligne porte déjà le titre. */
  title?: string
  /** `h1` quand la fiche est une page à part entière. */
  titleAs?: 'h1' | 'h2'
  /** Contenu placé sous une photo : titre plus petit, marges réduites. */
  belowMedia?: boolean
  /** Invitation à défiler, format large uniquement. */
  hint?: string
}>(), { titleAs: 'h2' })
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-panel-content {
  display: grid;
  gap: var(--ds-space-stack-l);
  justify-items: start;
  padding: var(--ds-space-stack-l) var(--ds-space-gutter-page) var(--ds-space-stack-xl);

  :slotted(.v-ds-detail-list) { width: 100%; margin-block-start: var(--ds-space-stack-m); }
  :slotted(.v-ds-text) { margin-block: var(--ds-space-stack-s) calc(var(--ds-space-stack-l) * -1); }
}

.v-ds-panel-content--below-media { gap: var(--ds-space-stack-m); padding-block-end: var(--ds-space-stack-m); }

@container ds-shell (max-width: #{$ds-breakpoint-shell}) {
  .v-ds-panel-content :slotted(.v-ds-button--width-wide) { width: 100%; }
}

.v-ds-panel-content__top { display: flex; align-items: baseline; justify-content: space-between; gap: var(--ds-space-inline-l); width: 100%; }
.v-ds-panel-content__hint { display: none; align-items: center; gap: var(--ds-space-inline-xs); white-space: nowrap; }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-panel-content { padding: var(--ds-space-stack-2xl) var(--ds-space-gutter-panel); }
  .v-ds-panel-content--below-media { gap: var(--ds-space-stack-m); padding: var(--ds-space-stack-l) var(--ds-space-gutter-media) var(--ds-space-stack-xl); }
  .v-ds-panel-content__hint { display: flex; }
}
</style>
