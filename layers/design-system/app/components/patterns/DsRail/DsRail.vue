<template>
  <aside class="v-ds-rail">
    <div class="v-ds-rail__narrow">
      <DsMenuBar
        :link="link"
        :open="menuOpen"
        @toggle="menuOpen = true"
      />
      <DsMenu
        v-if="menu"
        v-model:open="menuOpen"
        v-bind="menu"
        :link="link"
        :social="social"
      />
    </div>

    <div class="v-ds-rail__wide">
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
    </div>
  </aside>
</template>

<script lang="ts" setup>
import type { DsLink, DsSocialLink } from '../../../types/ds'

defineProps<{
  /** Signature affichée le long de la bande, format large uniquement. */
  label: string
  /** Accès intranet. */
  link?: DsLink
  /** Dans la bande en format large, dans le menu en format étroit. */
  social?: DsSocialLink[]
  /** Menu ouvert par la barre, format étroit uniquement. `current` : `to` de la page en cours. */
  menu?: { links: DsLink[], current?: string, action?: DsLink }
}>()

const menuOpen = ref(false)
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-rail { background: var(--ds-color-surface-rail); color: var(--ds-color-text-on-rail); }

/* Détache la barre des surfaces de la même couleur qui défilent dessous. */
.v-ds-rail__narrow {
  display: flex;
  flex-direction: column;
  height: var(--ds-size-rail-bar);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
}

.v-ds-rail__wide { display: none; }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-rail { width: var(--ds-size-rail); height: 100%; }
  .v-ds-rail__narrow { display: none; }

  .v-ds-rail__wide {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    padding-block-end: var(--ds-space-gutter-screen);
    border-inline: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  }

  .v-ds-rail__link {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--ds-space-inline-m);
    width: 100%;
    height: var(--ds-size-rail-link);
    /* Propriété physique : le texte vertical fait pivoter les axes logiques. */
    border-bottom: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
    color: inherit;
    text-decoration: none;
    writing-mode: vertical-rl;
  }

  .v-ds-rail__marker { color: var(--ds-color-text-on-rail-marker); }

  .v-ds-rail__label {
    position: absolute;
    top: 50%;
    left: 50%;
    translate: -50% -50%;
    writing-mode: vertical-rl;
    white-space: nowrap;
  }

  .v-ds-rail__social { margin-block-start: auto; }
}
</style>
