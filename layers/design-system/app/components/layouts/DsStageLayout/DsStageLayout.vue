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
        <h1 class="v-ds-stage-layout__logo"><DsLogo /></h1>
        <DsCursorTag
          v-if="current"
          :target="stage"
        >{{ current.label }}</DsCursorTag>
        <div class="v-ds-stage-layout__foot">
          <!-- L'étiquette avance avec les photos, de gauche à droite ; près du bord droit, elle s'arrête au bord. -->
          <div
            v-if="current"
            ref="tag"
            class="v-ds-stage-layout__tag"
            :style="{ '--v-ds-stage-position': index / slides.length }"
          ><DsTag>{{ current.label }}</DsTag></div>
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
  /** `label` : texte de l'étiquette, ex. « Ensemble Oro ». `light` : photo claire, le logo passe en noir en format large ; il reste blanc en format étroit. */
  slides: (DsMediaItem & { id: string, label: string, light?: boolean })[]
  /** Défilement automatique en ms, format large. 0 : aucun. */
  interval?: number
  /** Défilement automatique en ms, format étroit. 0 : aucun. */
  narrowInterval?: number
}>(), { interval: 5000, narrowInterval: 4000 })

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
const tag = useTemplateRef<HTMLElement>('tag')
const current = computed(() => props.slides[index.value])
const { next, previous, start, stop } = useDsSlideshow(() => props.slides.length, index, () => isNarrow() ? props.narrowInterval : props.interval)

/** L'étiquette n'est affichée qu'en format étroit : le CSS reste seul à connaître le seuil. */
function isNarrow(): boolean {
  return Boolean(tag.value?.offsetWidth)
}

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

.v-ds-stage-layout__rail:not(:has(dialog[open])) { view-transition-name: ds-rail; }

.v-ds-stage-layout__stage {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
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

.v-ds-stage-layout__logo {
  /* Marges automatiques : à égale distance de la barre du haut et de l'étiquette. */
  position: relative;
  width: min(100% - 2 * var(--ds-space-gutter-media), var(--ds-size-logo-stage));
  margin: auto;
  color: var(--ds-color-text-on-media);
}

.v-ds-stage-layout__tag {
  display: flex;

  /* Cale proportionnelle au rang de la photo : elle se réduit si l'étiquette manque de place.
     Sans transition : l'étiquette change de place d'un coup, comme la photo. */
  &::before {
    content: '';
    flex: 0 1 calc(100% * var(--v-ds-stage-position));
  }
}

.v-ds-stage-layout__tag :deep(.v-ds-tag) {
  flex: none;
  padding-block: var(--ds-space-inset-s);
  border: 0;
  background: var(--ds-color-surface-tag-stage);
  color: var(--ds-color-text-on-tag-stage);
}

.v-ds-stage-layout__foot {
  position: relative;
  z-index: var(--ds-layer-banner);
  margin: 0 var(--ds-space-gutter-screen) var(--ds-space-gutter-screen);
  display: grid;
  gap: var(--ds-space-inline-l);
}

.v-ds-stage-layout__banner { margin-block-start: var(--ds-space-stack-l); }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-stage-layout__grid { flex-direction: row-reverse; }
  .v-ds-stage-layout__tag { display: none; }

  .v-ds-stage-layout__logo {
    position: absolute;
    inset-block-start: 50%;
    inset-inline: 0;
    width: min(100% - 2 * var(--ds-space-gutter-page), var(--ds-size-logo-stage));
    margin-block: 0;
    color: inherit;
    translate: 0 -50%;
  }

  .v-ds-stage-layout__foot { position: absolute; inset: auto auto var(--ds-space-gutter-screen) var(--ds-space-gutter-screen); margin: 0; }
  .v-ds-stage-layout__banner { margin: 0; }
}
</style>
