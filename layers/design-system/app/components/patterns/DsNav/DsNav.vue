<template>
  <nav
    class="v-ds-nav"
    :class="{ 'v-ds-nav--empty': !back && !currentLink }"
    :aria-label="label"
  >
    <ul class="v-ds-nav__wide">
      <li
        v-for="link in links"
        :key="link.to"
      >
        <DsPill
          :to="link.to"
          :current="link.to === current"
        >{{ link.label }}</DsPill>
      </li>
    </ul>

    <div class="v-ds-nav__narrow">
      <DsPill
        v-if="back"
        class="v-ds-nav__current"
        :to="back.to"
      ><DsIcon name="arrow-left" />{{ back.label }}</DsPill>
      <DsPill
        v-if="currentLink && !back"
        class="v-ds-nav__current"
        :to="currentLink.to"
        current
      ><DsIcon name="dot" />{{ currentLink.shortLabel ?? currentLink.label }}</DsPill>
    </div>
  </nav>
</template>

<script lang="ts" setup>
import type { DsLink } from '../../../types/ds'

const props = withDefaults(defineProps<{
  /** `shortLabel` sert à la pastille courante en format étroit. */
  links: (DsLink & { shortLabel?: string })[]
  /** `to` de la page en cours. */
  current?: string
  /** Lien de retour, format étroit uniquement (fiche artiste). Prend la place de la page en cours. */
  back?: DsLink
  label?: string
}>(), { label: 'Navigation principale' })

const currentLink = computed(() => props.links.find(link => link.to === props.current))
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-nav { padding: var(--ds-space-gutter-screen) var(--ds-space-gutter-screen) var(--ds-space-inset-xs); }
.v-ds-nav__wide { display: none; flex-wrap: wrap; gap: var(--ds-space-inline-s); list-style: none; }
/* Format étroit : le menu est dans DsRail ; ici, la page en cours ou le retour. */
.v-ds-nav--empty { display: none; }

.v-ds-nav__narrow {
  display: flex;

  .v-ds-nav__current { margin-inline-start: auto; background: var(--ds-color-surface-selected); color: var(--ds-color-text-primary); }
}

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-nav--empty { display: block; }
  .v-ds-nav__wide { display: flex; }
  .v-ds-nav__narrow { display: none; }
}
</style>
