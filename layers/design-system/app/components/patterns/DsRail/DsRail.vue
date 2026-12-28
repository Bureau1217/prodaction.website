<template>
  <aside class="v-ds-rail">
    <NuxtLink
      v-if="link"
      class="v-ds-rail__link g-ds-label"
      :to="link.to"
    >
      <DsIcon
        class="v-ds-rail__marker"
        name="dot"
      />
      {{ link.label }}
    </NuxtLink>
    <p class="v-ds-rail__label g-ds-button">{{ label }}</p>
    <DsSocialLinks
      v-if="social?.length"
      class="v-ds-rail__social"
      direction="column"
      :links="social"
    />
  </aside>
</template>

<script lang="ts" setup>
import type { DsLink, DsSocialLink } from '../../../types/ds'

defineProps<{
  /** Signature affichée le long de la bande. */
  label: string
  /** Accès intranet. */
  link?: DsLink
  /** Format large uniquement ; le menu les reprend en format étroit. */
  social?: DsSocialLink[]
}>()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-rail {
  display: flex;
  flex-direction: row-reverse;
  align-items: stretch;
  justify-content: space-between;
  min-height: var(--ds-size-rail-bar);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  background: var(--ds-color-surface-rail);
  color: var(--ds-color-text-on-rail);
}

.v-ds-rail__link {
  display: flex;
  align-items: center;
  gap: var(--ds-space-inline-m);
  padding-inline: var(--ds-space-gutter-screen);
  border-inline-start: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  color: inherit;
  text-decoration: none;
}

.v-ds-rail__marker { color: var(--ds-color-text-on-rail-marker); }
.v-ds-rail__label { align-self: center; margin-inline-end: auto; padding-inline: var(--ds-space-gutter-screen); }
.v-ds-rail__social { display: none; }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-rail {
    position: relative;
    flex-direction: column;
    align-items: center;
    width: var(--ds-size-rail);
    height: 100%;
    min-height: 0;
    padding-block-end: var(--ds-space-gutter-screen);
    border-block-end: 0;
    border-inline: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  }

  .v-ds-rail__link {
    width: 100%;
    height: var(--ds-size-rail-link);
    padding: 0;
    /* Propriétés physiques : le texte vertical fait pivoter les axes logiques. */
    border-left: 0;
    border-bottom: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
    writing-mode: vertical-rl;
    justify-content: center;
  }

  .v-ds-rail__label {
    position: absolute;
    top: 50%;
    left: 50%;
    margin: 0;
    padding: 0;
    translate: -50% -50%;
    writing-mode: vertical-rl;
    white-space: nowrap;
  }

  .v-ds-rail__social { display: flex; margin-block-start: auto; }
}
</style>
