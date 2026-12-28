<template>
  <component
    :is="to ? NuxtLink : 'button'"
    class="v-ds-pill g-ds-label"
    :class="{ 'v-ds-pill--current': current }"
    v-bind="to ? { to } : { type: 'button' }"
    :aria-current="to && current ? 'page' : undefined"
  >
    <slot />
    <DsIcon
      v-if="icon"
      :name="icon"
    />
  </component>
</template>

<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { DsIconName } from '../../../design-system/icons'

defineProps<{
  /** Destination : rend un lien. Sans `to` : un bouton (ex. Menu). */
  to?: string
  /** Page en cours. */
  current?: boolean
  icon?: DsIconName
}>()
</script>

<style lang="scss" scoped>
.v-ds-pill {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--ds-space-inline-m);
  min-height: var(--ds-size-control-s);
  padding-inline: var(--ds-space-inset-l);
  border: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-control);
  background: var(--ds-color-action-neutral);
  color: var(--ds-color-action-on-neutral);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ds-motion-feedback), color var(--ds-motion-feedback);

  &:hover { background: var(--ds-color-surface-selected); color: var(--ds-color-text-on-selected); }

  /* Zone tactile de 44 px sans changer le dessin. */
  &::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    inset-block: calc((var(--ds-size-control-s) - var(--ds-size-target)) / 2);
  }
}

.v-ds-pill--current,
.v-ds-pill--current:hover { background: var(--ds-color-action-primary); color: var(--ds-color-action-on-primary); }
</style>
