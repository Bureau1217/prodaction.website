<template>
  <DsCookieBanner
    :text="detailed ? 'Un seul, pour votre choix' : undefined"
    @accept="consent = 'accepted'"
    @manage="detailed = !detailed"
    @refuse="consent = 'refused'"
  />
</template>

<script lang="ts" setup>
/** « Gérer » explique ce qui est utilisé. À compléter si un outil de mesure est ajouté. */
const consent = useCookieConsent()
const detailed = ref(false)
</script>
