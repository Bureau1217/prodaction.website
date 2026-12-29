<template>
  <DsNav
    v-if="menu.length"
    :links="menu"
    :current="current"
    :back="back"
  />
</template>

<script lang="ts" setup>
import type { DsLink } from '../../../layers/design-system/app/types/ds'

defineProps<{
  /** Chemin de la page en cours, ex. `/services`. */
  current?: string
  /** Retour à l'index depuis une fiche, format étroit. */
  back?: DsLink
}>()

const { menu } = await useSiteLinks()
</script>
