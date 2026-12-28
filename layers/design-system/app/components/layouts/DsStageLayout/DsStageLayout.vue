<template>
  <div class="v-ds-stage-layout">
    <div class="v-ds-stage-layout__grid">
      <div class="v-ds-stage-layout__rail"><slot name="rail" /></div>
      <main
        ref="stage"
        class="v-ds-stage-layout__stage"
        :class="{ 'v-ds-stage-layout__stage--light': current?.light }"
        @pointermove="onPointerMove"
        @click="onTap"
      >
        <img
          v-for="(slide, position) in slides"
          :key="slide.id"
          class="v-ds-stage-layout__image"
          :class="{ 'v-ds-stage-layout__image--current': position === index }"
          :style="{ objectPosition: slide.focus }"
          :src="slide.src"
          :alt="position === index ? slide.alt : ''"
          :loading="position === 0 ? 'eager' : 'lazy'"
        >
        <div
          class="v-ds-stage-layout__nav"
          @click.stop
        ><slot name="nav" /></div>
        <div
          class="v-ds-stage-layout__progress"
          aria-hidden="true"
        >
          <span
            v-for="(slide, position) in slides"
            :key="slide.id"
            :class="{ 'v-ds-stage-layout__segment--current': position === index }"
          />
        </div>
        <h1 class="v-ds-stage-layout__logo"><DsLogo /></h1>
        <DsCursorTag
          v-if="current"
          :target="stage"
        >{{ current.label }}</DsCursorTag>
        <div class="v-ds-stage-layout__foot">
          <div
            v-if="current"
            class="v-ds-stage-layout__tag"
          ><DsTag>{{ current.label }}</DsTag></div>
          <DsText
            v-if="slides.length > 1"
            class="v-ds-stage-layout__hint"
            variant="meta"
          >{{ hint }}</DsText>
          <div
            v-if="$slots.banner"
            class="v-ds-stage-layout__banner"
            @click.stop
          ><slot name="banner" /></div>
        </div>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
import type { DsMediaItem } from '../../../types/ds'

const props = withDefaults(defineProps<{
  /** `label` : texte de l'étiquette, ex. « Ensemble Oro ». `light` : photo claire, le logo passe en noir. */
  slides: (DsMediaItem & { id: string, label: string, light?: boolean })[]
  /** Défilement automatique en ms. 0 : aucun. */
  interval?: number
  /** Consigne de défilement, format étroit uniquement. */
  hint?: string
}>(), { interval: 5000, hint: 'Touchez à gauche ou à droite · défilement auto' })

defineSlots<{
  /** DsRail */
  rail?: () => unknown
  /** DsNav */
  nav?: () => unknown
  /** DsCookieBanner */
  banner?: () => unknown
}>()

const index = defineModel<number>('index', { default: 0 })
const stage = useTemplateRef<HTMLElement>('stage')
const current = computed(() => props.slides[index.value])
const { next, previous, start, stop } = useDsSlideshow(() => props.slides.length, index, () => props.interval)

/** Position horizontale du pointeur dans la scène, de 0 à 1. */
function ratio(event: PointerEvent | MouseEvent): number {
  const box = stage.value?.getBoundingClientRect()
  return box ? Math.min(0.999, Math.max(0, (event.clientX - box.left) / box.width)) : 0
}

/** Souris : la position choisit la photo, de gauche à droite. */
function onPointerMove(event: PointerEvent): void {
  if (event.pointerType !== 'mouse') return
  stop()
  index.value = Math.floor(ratio(event) * props.slides.length)
}

/** Toucher : moitié gauche, photo précédente ; moitié droite, suivante. */
function onTap(event: MouseEvent): void {
  if (window.matchMedia('(hover: hover)').matches) return
  if (ratio(event) < 0.5) previous()
  else next()
  start()
}
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-stage-layout { container: ds-shell / inline-size; }
.v-ds-stage-layout__grid { display: flex; flex-direction: column; height: 100dvh; }

.v-ds-stage-layout__stage {
  position: relative;
  flex: 1;
  overflow: hidden;
  background: var(--ds-color-surface-media);
  color: var(--ds-color-text-on-media);
}

.v-ds-stage-layout__stage--light { color: var(--ds-color-text-primary); }

.v-ds-stage-layout__image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* Coupe franche d'une photo à l'autre, sans fondu. */
  opacity: 0;
}

.v-ds-stage-layout__image--current { opacity: 1; }
.v-ds-stage-layout__nav { position: relative; z-index: var(--ds-layer-raised); }

.v-ds-stage-layout__progress {
  position: relative;
  display: flex;
  gap: var(--ds-space-inline-xs);
  padding: var(--ds-space-inset-s) var(--ds-space-gutter-screen);

  span { flex: 1; height: var(--ds-size-progress); background: currentColor; opacity: 0.4; }
  .v-ds-stage-layout__segment--current { opacity: 1; }
}

.v-ds-stage-layout__logo {
  position: absolute;
  inset-block-start: 50%;
  inset-inline: 0;
  width: min(100% - 2 * var(--ds-space-gutter-page), var(--ds-size-logo-stage));
  margin-inline: auto;
  translate: 0 -50%;
}

.v-ds-stage-layout__foot {
  position: absolute;
  z-index: var(--ds-layer-banner);
  inset: auto var(--ds-space-gutter-screen) var(--ds-space-gutter-screen);
  display: grid;
  gap: var(--ds-space-inline-l);
}

.v-ds-stage-layout__banner { margin-block-start: var(--ds-space-stack-l); }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-stage-layout__grid { flex-direction: row-reverse; }
  .v-ds-stage-layout__rail { view-transition-name: ds-rail; }
  .v-ds-stage-layout__progress,
  .v-ds-stage-layout__tag,
  .v-ds-stage-layout__hint { display: none; }
  .v-ds-stage-layout__foot { inset-inline-end: auto; }
  .v-ds-stage-layout__banner { margin: 0; }
}
</style>
