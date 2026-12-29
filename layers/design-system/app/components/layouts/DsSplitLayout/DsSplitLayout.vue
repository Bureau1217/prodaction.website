<template>
  <div
    class="v-ds-split-layout"
    :class="[`v-ds-split-layout--narrow-${narrow}`, { 'v-ds-split-layout--open': open }]"
  >
    <div class="v-ds-split-layout__grid">
      <div class="v-ds-split-layout__rail"><slot name="rail" /></div>
      <div class="v-ds-split-layout__nav"><slot name="nav" /></div>
      <main class="v-ds-split-layout__index">
        <slot />
        <NuxtLink
          class="v-ds-split-layout__logo"
          :to="homeTo"
          aria-label="Accueil prod’action"
        ><DsLogo /></NuxtLink>
      </main>
      <div
        class="v-ds-split-layout__panel"
        role="region"
        :aria-label="panelLabel"
        :inert="!open"
      >
        <slot
          v-if="open"
          name="panel"
        />
      </div>
    </div>
    <div
      v-if="$slots.banner"
      class="v-ds-split-layout__banner"
    >
      <slot name="banner" />
    </div>
  </div>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  /** Panneau ouvert. Fermé, l'index prend toute la largeur. */
  open?: boolean
  /** Format étroit : `index` ou `panel` seul (l'autre est une page à part ou un accordéon), `stack` empile les deux. */
  narrow?: 'index' | 'panel' | 'stack'
  /** Nom accessible du panneau. */
  panelLabel?: string
  /** Destination du logo. */
  homeTo?: string
}>(), { narrow: 'index', panelLabel: 'Détail', homeTo: '/' })

defineSlots<{
  /** DsRail */
  rail?: () => unknown
  /** DsNav */
  nav?: () => unknown
  /** Colonne d'index : DsPageHeader puis DsIndexList ou DsForm. */
  default?: () => unknown
  /** DsMediaViewer, DsPanelContent, DsDetailList. */
  panel?: () => unknown
  /** DsCookieBanner */
  banner?: () => unknown
}>()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-split-layout {
  position: relative;
  container: ds-shell / inline-size;
  background: var(--ds-color-surface-page);
  color: var(--ds-color-text-primary);
}

.v-ds-split-layout__grid { display: flex; flex-direction: column; min-height: 100dvh; }
.v-ds-split-layout__logo { display: none; }

/* La barre du menu reste accessible pendant le défilement. Menu ouvert, c'est la sienne qui porte
   le nom de transition : elle remonte en haut de la page suivante. */
.v-ds-split-layout__rail { position: sticky; z-index: var(--ds-layer-banner); inset-block-start: 0; }
.v-ds-split-layout__rail:not(:has(dialog[open])) { view-transition-name: ds-rail; }

.v-ds-split-layout__panel {
  container: ds-panel / inline-size;
  flex: 1;
  background: var(--ds-color-surface-panel);
  color: var(--ds-color-text-on-panel);
}

.v-ds-split-layout--narrow-index .v-ds-split-layout__panel,
.v-ds-split-layout--narrow-panel .v-ds-split-layout__index { display: none; }

/* Fiche en format étroit : le retour reste à la place de la pastille de l'index, à droite.
   Sans photo, le titre commence dessous, comme sur l'index. Avec photo, il flotte dessus et la légende s'arrête avant lui. */
.v-ds-split-layout--narrow-panel {
  .v-ds-split-layout__nav { background: var(--ds-color-surface-panel); }
  .v-ds-split-layout__panel { display: flex; flex-direction: column; }
  .v-ds-split-layout__panel :slotted(.v-ds-pager) { margin-block-start: auto; }

  &:has(.v-ds-media-viewer) .v-ds-split-layout__nav { position: relative; z-index: var(--ds-layer-raised); height: 0; }
}

/* La photo laisse la place au texte et aux liens de bas de fiche : elle rétrécit, jusqu'à sa hauteur
   minimale, pour que tout tienne dans l'écran. Au-delà, la page défile. */
@container ds-shell not (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-split-layout--narrow-panel .v-ds-split-layout__grid { min-height: 100svh; }

  .v-ds-split-layout--narrow-panel .v-ds-split-layout__panel :slotted(.v-ds-media-viewer) {
    flex: 1 0 calc(100cqi / (var(--ds-ratio-panel-media-short)));
    max-height: calc(100cqi / (var(--ds-ratio-panel-media-narrow)));
    aspect-ratio: auto;
  }
}

/* Index et panneau empilés : l'index remplit le premier écran, sous la barre et la pastille. */
.v-ds-split-layout--narrow-stack .v-ds-split-layout__index {
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - var(--ds-size-rail-bar) - var(--ds-space-gutter-screen) - var(--ds-size-control-s) - var(--ds-space-inset-xs));
}

.v-ds-split-layout__banner {
  position: fixed;
  z-index: var(--ds-layer-banner);
  inset: auto var(--ds-space-gutter-screen) var(--ds-space-gutter-screen);
}

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-split-layout__grid {
    display: grid;
    grid-template: 'nav rail panel' auto 'index rail panel' minmax(0, 1fr) / minmax(0, 1fr) var(--ds-size-rail) minmax(0, 0fr);
    height: 100dvh;
    overflow: hidden;
    transition: grid-template-columns var(--ds-motion-layout);
  }

  .v-ds-split-layout--open .v-ds-split-layout__grid { grid-template-columns: minmax(0, 1fr) var(--ds-size-rail) minmax(0, 1fr); }

  .v-ds-split-layout.v-ds-split-layout .v-ds-split-layout__nav { grid-area: nav; height: auto; background: none; }
  .v-ds-split-layout__rail { grid-area: rail; position: static; }

  .v-ds-split-layout .v-ds-split-layout__index {
    grid-area: index;
    min-height: 0;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  }

  /* Largeur fixe : le panneau glisse avec la bande, son texte ne se recompose pas. */
  .v-ds-split-layout .v-ds-split-layout__panel {
    grid-area: panel;
    display: block;
    width: calc((100cqi - var(--ds-size-rail)) / 2);
    overflow-y: auto;
  }

  .v-ds-split-layout--open .v-ds-split-layout__panel { view-transition-name: ds-panel; }

  .v-ds-split-layout__logo {
    display: block;
    flex: none;
    width: var(--ds-size-logo-footer);
    color: inherit;
    margin: auto 0 0 var(--ds-space-inset-s);
    padding-block: var(--ds-space-stack-xl) var(--ds-space-inset-l);
  }

  .v-ds-split-layout__banner { inset-inline-end: auto; }
}
</style>
