<template>
  <svg
    class="v-ds-logo"
    :viewBox="baseline ? '0 0 940 302' : '0 0 717 302'"
    fill="currentColor"
    role="img"
    :aria-label="label"
  >
    <path
      v-for="d in LOGO_MARK_PATHS"
      :key="d"
      :d="d"
    />
    <template v-if="baseline">
      <path
        v-for="d in LOGO_BASELINE_PATHS"
        :key="d"
        :d="d"
      />
    </template>
  </svg>
</template>

<script lang="ts" setup>
import { LOGO_BASELINE_PATHS, LOGO_MARK_PATHS } from '../../../design-system/logo-paths'

withDefaults(defineProps<{
  /** Affiche « Bureau de gestion culturelle ». */
  baseline?: boolean
  label?: string
}>(), { baseline: true, label: 'prod’action — Bureau de gestion culturelle' })
</script>

<style lang="scss" scoped>
/* La largeur est donnée par le parent. */
.v-ds-logo { display: block; width: 100%; height: auto; }
</style>
