<template>
  <nav
    class="v-ds-nav"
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
        class="v-ds-nav__back"
        :to="back.to"
      ><DsIcon name="arrow-left" />{{ back.label }}</DsPill>
      <DsPill
        aria-haspopup="dialog"
        @click="menuOpen = true"
      >Menu</DsPill>
      <DsPill
        v-if="currentLink && !back"
        :to="currentLink.to"
        current
      >{{ currentLink.shortLabel ?? currentLink.label }}</DsPill>
    </div>

    <DsMenu
      v-model:open="menuOpen"
      :links="links"
      :current="current"
      :action="action"
      :social="social"
    />
  </nav>
</template>

<script lang="ts" setup>
import type { DsLink, DsSocialLink } from '../../../types/ds'

const props = withDefaults(defineProps<{
  /** `shortLabel` sert à la pastille courante en format étroit. */
  links: (DsLink & { shortLabel?: string })[]
  /** `to` de la page en cours. */
  current?: string
  /** Lien de retour, format étroit uniquement (fiche artiste). */
  back?: DsLink
  /** Bouton du menu étroit (intranet). */
  action?: DsLink
  social?: DsSocialLink[]
  label?: string
}>(), { label: 'Navigation principale' })

const menuOpen = ref(false)
const currentLink = computed(() => props.links.find(link => link.to === props.current))
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-nav { padding: var(--ds-space-gutter-screen) var(--ds-space-gutter-screen) var(--ds-space-inset-xs); }
.v-ds-nav__wide { display: none; flex-wrap: wrap; gap: var(--ds-space-inline-s); list-style: none; }
.v-ds-nav__narrow { display: flex; justify-content: space-between; }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-nav__wide { display: flex; }
  .v-ds-nav__narrow { display: none; }
}
</style>
