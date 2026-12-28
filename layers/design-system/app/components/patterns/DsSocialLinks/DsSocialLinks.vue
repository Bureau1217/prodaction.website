<template>
  <ul
    class="v-ds-social-links"
    :class="`v-ds-social-links--${direction}`"
  >
    <li
      v-for="link in links"
      :key="link.to"
    >
      <DsIconButton
        :icon="link.icon"
        :label="link.label"
        :to="link.to"
      />
    </li>
  </ul>
</template>

<script lang="ts" setup>
import type { DsSocialLink } from '../../../types/ds'

withDefaults(defineProps<{
  links: DsSocialLink[]
  direction?: 'row' | 'column'
}>(), { direction: 'row' })
</script>

<style lang="scss" scoped>
.v-ds-social-links { display: flex; gap: var(--ds-space-inline-xs); list-style: none; }
.v-ds-social-links--column { flex-direction: column; }
</style>
