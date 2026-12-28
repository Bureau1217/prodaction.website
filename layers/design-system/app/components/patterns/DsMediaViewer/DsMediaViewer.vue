<template>
  <section
    class="v-ds-media-viewer"
    aria-roledescription="visionneuse"
    :aria-label="label"
    @keydown.left="previous"
    @keydown.right="next"
  >
    <img
      v-if="current"
      class="v-ds-media-viewer__image"
      :src="current.src"
      :alt="current.alt"
    >
    <div class="v-ds-media-viewer__caption g-ds-meta">
      <span>{{ current?.caption }}</span>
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
const pad = (value: number): string => String(value).padStart(2, '0')
</script>

<style lang="scss" scoped>
.v-ds-media-viewer {
  position: relative;
  aspect-ratio: var(--ds-ratio-panel-media);
  overflow: hidden;
  background: var(--ds-color-surface-media);
  color: var(--ds-color-text-on-media);
}

.v-ds-media-viewer__image { display: block; width: 100%; height: 100%; object-fit: cover; }

.v-ds-media-viewer__caption {
  position: absolute;
  inset: 0 0 auto;
  display: flex;
  justify-content: space-between;
  gap: var(--ds-space-inline-l);
  padding: var(--ds-space-gutter-media) var(--ds-space-gutter-media) var(--ds-space-gutter-panel);
  background: var(--ds-gradient-media-caption);
}

.v-ds-media-viewer__counter { white-space: nowrap; }

.v-ds-media-viewer__previous,
.v-ds-media-viewer__next { position: absolute; inset-block-start: 50%; translate: 0 -50%; }
.v-ds-media-viewer__previous { inset-inline-start: var(--ds-space-inset-m); }
.v-ds-media-viewer__next { inset-inline-end: var(--ds-space-inset-m); }
</style>
