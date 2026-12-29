<template>
  <section
    class="v-block-base"
    :class="[type ? `v-block-base--${type}` : undefined, { 'v-block-base--flush': flush }]"
  >
    <DsText
      v-if="hasText(title)"
      class="v-block-base__title"
      variant="title-item"
      as="h2"
    >{{ title }}</DsText>

    <div class="v-block-base__body">
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
/**
 * Enveloppe commune des blocks : titre optionnel + contenu.
 * Dépendances projet : design system (`Ds*`), `hasText` (app/utils/kirby.ts).
 */
defineProps<{
  title?: string | null
  /** Identifiant du block, utilisé comme modificateur de classe. */
  type?: string
  /** Contenu bord à bord (liste, formulaire), séparé du titre par un filet. */
  flush?: boolean
}>()
</script>

<style lang="scss" scoped>
.v-block-base + .v-block-base { border-block-start: var(--ds-border-width-hairline) solid var(--ds-color-border-strong); }
.v-block-base__title { padding: var(--ds-space-stack-l) var(--ds-space-gutter-page) 0; }
.v-block-base__body { padding: var(--ds-space-stack-m) var(--ds-space-gutter-page) var(--ds-space-stack-l); }

.v-block-base--flush {
  .v-block-base__title { padding-block-end: var(--ds-space-stack-m); border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle); }
  .v-block-base__body { padding: 0; }
}

/* Transmet au formulaire la hauteur disponible dans la page (Contact, format étroit). */
.v-block-base--form,
.v-block-base--form .v-block-base__body { flex: 1 0 auto; display: flex; flex-direction: column; }
</style>
