<template>
  <component
    :is="to ? NuxtLink : 'button'"
    class="v-ds-icon-button"
    :class="`v-ds-icon-button--${variant}`"
    v-bind="to ? { to } : { type: 'button' }"
    :aria-label="label"
  >
    <DsIcon
      :name="icon"
      :size="variant === 'solid' ? 'm' : 'l'"
    />
  </component>
</template>

<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { DsIconName } from '../../../design-system/icons'

withDefaults(defineProps<{
  icon: DsIconName
  /** Nom accessible, obligatoire. */
  label: string
  to?: string
  /** solid : rond blanc. bare : icône nue de 32 px, posée sur une photo. */
  variant?: 'solid' | 'bare'
}>(), { variant: 'solid' })
</script>

<style lang="scss" scoped>
.v-ds-icon-button {
  display: inline-grid;
  place-items: center;
  flex: none;
  padding: 0;
  border: 0;
  border-radius: var(--ds-radius-control);
  cursor: pointer;
  transition: background-color var(--ds-motion-feedback);
}

.v-ds-icon-button--solid {
  width: var(--ds-size-icon-button);
  height: var(--ds-size-icon-button);
  background: var(--ds-color-action-neutral);
  color: var(--ds-color-text-brand);

  &:hover { background: var(--ds-color-surface-selected); }
}

.v-ds-icon-button--bare {
  width: var(--ds-size-target);
  height: var(--ds-size-target);
  background: transparent;
  color: var(--ds-color-surface-selected);
}
</style>
