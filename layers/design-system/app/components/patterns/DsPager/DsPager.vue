<template>
  <nav
    class="v-ds-pager g-ds-body"
    :aria-label="label"
  >
    <NuxtLink
      class="v-ds-pager__link"
      :to="previous.to"
      :aria-label="`Précédent : ${previous.label}`"
    ><DsIcon name="arrow-left" />Précédent</NuxtLink>
    <NuxtLink
      class="v-ds-pager__link"
      :to="next.to"
      :aria-label="`Suivant : ${next.label}`"
    >Suivant<DsIcon name="arrow-right" /></NuxtLink>
  </nav>
</template>

<script lang="ts" setup>
import type { DsLink } from '../../../types/ds'

withDefaults(defineProps<{
  /** `label` : nom de la fiche, lu par les lecteurs d'écran. */
  previous: DsLink
  next: DsLink
  /** Nom accessible de la navigation. */
  label?: string
}>(), { label: 'Autres fiches' })
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-pager {
  display: flex;
  justify-content: space-between;
  gap: var(--ds-space-inline-l);
  padding: 0 var(--ds-space-gutter-page) var(--ds-space-gutter-screen);
}

.v-ds-pager__link {
  display: inline-flex;
  align-items: center;
  gap: var(--ds-space-inline-m);
  min-height: var(--ds-size-control-l);
  color: inherit;
  text-decoration: none;
  transition: opacity var(--ds-motion-feedback);

  &:hover { opacity: 0.85; }
}

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-pager { display: none; }
}
</style>
