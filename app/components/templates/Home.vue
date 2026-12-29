<template>
  <DsStageLayout :slides="slides">
    <template #rail><SiteRail /></template>
    <template #nav><SiteNav /></template>
    <template
      v-if="!consent"
      #banner
    ><SiteCookieBanner /></template>
  </DsStageLayout>
</template>

<script lang="ts" setup>
import type { KirbyPage } from '#shared/types/kirby-page'

/** Accueil plein écran (blueprint pages/home.yml), affiché dès qu'une photo est choisie. */
const props = defineProps<{
  page: KirbyPage
}>()

const consent = useCookieConsent()
await useOrganizationSchema()

const slides = computed(() => props.page.slides.flatMap((slide, index) => slide.photo
  ? [{
      id: String(index),
      src: slide.photo.url,
      alt: slide.photo.alt,
      focus: slide.photo.focus || undefined,
      light: slide.is_light,
      label: slide.label,
    }]
  : []))
</script>
