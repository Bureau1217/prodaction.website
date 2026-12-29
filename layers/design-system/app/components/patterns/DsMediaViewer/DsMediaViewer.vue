<template>
  <section
    class="v-ds-media-viewer"
    aria-roledescription="visionneuse"
    :aria-label="label"
    @keydown.left="previous"
    @keydown.right="next"
    @touchstart.passive="touchX = $event.changedTouches[0]?.clientX"
    @touchend.passive="onSwipe"
  >
    <img
      v-if="current"
      class="v-ds-media-viewer__image"
      :style="{ objectPosition: current.focus }"
      :src="current.src"
      :alt="current.alt"
    >
    <div class="v-ds-media-viewer__caption g-ds-meta">
      <span class="v-ds-media-viewer__text">{{ current?.caption }}<span
        v-if="current?.credit"
        class="v-ds-media-viewer__credit"
      >{{ current.credit }}</span></span>
      <span
        v-if="items.length > 1"
        class="v-ds-media-viewer__counter"
        aria-live="polite"
      >Photo {{ pad(index + 1) }} / {{ pad(items.length) }}</span>
    </div>
    <template v-if="items.length > 1">
      <DsIconButton
        class="v-ds-media-viewer__previous"
        icon="chevron-left"
        label="Photo précédente"
        variant="bare"
        @click="previous"
      />
      <DsIconButton
        class="v-ds-media-viewer__next"
        icon="chevron-right"
        label="Photo suivante"
        variant="bare"
        @click="next"
      />
      <div
        class="v-ds-media-viewer__dots"
        aria-hidden="true"
      >
        <span
          v-for="(item, position) in items"
          :key="item.src"
          :class="{ 'v-ds-media-viewer__dot--current': position === index }"
        />
      </div>
    </template>
  </section>
</template>

<script lang="ts" setup>
import type { DsMediaItem } from '../../../types/ds'

const props = defineProps<{
  items: DsMediaItem[]
  /** Nom accessible, ex. « Photos de l’Ensemble Oro ». */
  label: string
}>()

const index = defineModel<number>('index', { default: 0 })
const current = computed<DsMediaItem | undefined>(() => props.items[index.value])
const { next, previous } = useDsSlideshow(() => props.items.length, index)

/** Glissement minimal, en px, pour changer de photo. */
const SWIPE_MIN = 40
const touchX = ref<number>()

function onSwipe(event: TouchEvent): void {
  const distance = (event.changedTouches[0]?.clientX ?? 0) - (touchX.value ?? 0)
  if (props.items.length < 2 || Math.abs(distance) < SWIPE_MIN) return
  if (distance > 0) previous()
  else next()
}

const pad = (value: number): string => String(value).padStart(2, '0')
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-media-viewer {
  position: relative;
  aspect-ratio: var(--ds-ratio-panel-media-narrow);
  overflow: hidden;
  background: var(--ds-color-surface-media);
  color: var(--ds-color-text-on-media);
}

.v-ds-media-viewer__image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }

.v-ds-media-viewer__caption {
  position: absolute;
  inset: 0 0 auto;
  display: flex;
  justify-content: space-between;
  gap: var(--ds-space-inline-l);
  padding: var(--ds-space-gutter-screen) var(--ds-space-gutter-page) var(--ds-space-gutter-panel);
  background: var(--ds-gradient-media-caption);
}

/* La droite de la photo est réservée au bouton de retour ; la légende est centrée sur sa hauteur. */
.v-ds-media-viewer__text { display: grid; align-content: center; min-height: var(--ds-size-control-s); max-width: 65%; text-wrap: balance; }
.v-ds-media-viewer__counter { display: none; white-space: nowrap; }
.v-ds-media-viewer__credit { display: block; margin-block-start: var(--ds-space-stack-xs); }

.v-ds-media-viewer__dots {
  position: absolute;
  inset: auto 0 var(--ds-space-inset-l);
  display: flex;
  justify-content: center;
  gap: var(--ds-space-inline-m);
  pointer-events: none;

  span { width: var(--ds-size-gallery-dot); height: var(--ds-size-gallery-dot); border-radius: var(--ds-radius-control); background: var(--ds-color-text-on-media); }
  .v-ds-media-viewer__dot--current { background: var(--ds-color-surface-selected); }
}

/* Format étroit : chaque moitié de la photo est un bouton, sans flèche. Les points situent la photo. */
.v-ds-media-viewer .v-ds-media-viewer__previous,
.v-ds-media-viewer .v-ds-media-viewer__next {
  position: absolute;
  inset-block: 0;
  width: 50%;
  height: auto;
  border-radius: var(--ds-radius-none);

  :deep(.v-ds-icon) { display: none; }
}

.v-ds-media-viewer .v-ds-media-viewer__previous { inset-inline-start: 0; }
.v-ds-media-viewer .v-ds-media-viewer__next { inset-inline-end: 0; }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-media-viewer { aspect-ratio: var(--ds-ratio-panel-media); }
  .v-ds-media-viewer__caption { padding-block-start: var(--ds-space-gutter-media); padding-inline: var(--ds-space-gutter-media); }
  .v-ds-media-viewer__text { display: block; min-height: 0; max-width: none; }
  .v-ds-media-viewer__counter { display: inline; }
  .v-ds-media-viewer__dots { display: none; }

  .v-ds-media-viewer__credit {
    display: inline;

    &::before { content: ' · '; }
  }

  .v-ds-media-viewer .v-ds-media-viewer__previous,
  .v-ds-media-viewer .v-ds-media-viewer__next {
    inset-block: 50% auto;
    width: var(--ds-size-target);
    height: var(--ds-size-target);
    border-radius: var(--ds-radius-control);
    translate: 0 -50%;

    :deep(.v-ds-icon) { display: block; }
  }

  .v-ds-media-viewer .v-ds-media-viewer__previous { inset-inline-start: var(--ds-space-inset-m); }
  .v-ds-media-viewer .v-ds-media-viewer__next { inset-inline-end: var(--ds-space-inset-m); }
}
</style>
