<template>
  <component
    :is="tag"
    class="v-ds-button"
    :class="[`v-ds-button--${variant}`, `v-ds-button--${size}`, `v-ds-button--width-${width}`, variant === 'neutral' ? 'g-ds-button-plain' : size === 'xl' ? 'g-ds-button' : 'g-ds-label']"
    v-bind="linkOrButton"
  >
    <span><slot /></span>
    <DsIcon
      v-if="icon"
      :name="icon"
    />
  </component>
</template>

<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { DsIconName } from '../../../design-system/icons'

const props = withDefaults(defineProps<{
  /** primary : action de la page. accent : action dans un panneau. outline : secondaire. neutral : sur un bandeau. */
  variant?: 'primary' | 'accent' | 'outline' | 'neutral'
  size?: 'm' | 'l' | 'xl'
  /** hug : largeur du texte. wide : 280 px. fill : toute la largeur. */
  width?: 'hug' | 'wide' | 'fill'
  /** Icône à droite du texte. */
  icon?: DsIconName
  /** Destination : rend un lien au lieu d'un bouton. */
  to?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}>(), { variant: 'primary', size: 'l', width: 'hug', type: 'button' })

const tag = computed(() => props.to ? NuxtLink : 'button')
const linkOrButton = computed(() => props.to ? { to: props.to } : { type: props.type, disabled: props.disabled })
</script>

<style lang="scss" scoped>
.v-ds-button {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-inline-m);
  max-width: 100%;
  padding-inline: var(--ds-space-inset-xl);
  border: var(--ds-border-width-hairline) solid transparent;
  border-radius: var(--ds-radius-control);
  text-align: start;
  text-decoration: none;
  cursor: pointer;
  transition: opacity var(--ds-motion-feedback), background-color var(--ds-motion-feedback);

  &:hover { opacity: 0.85; }
  &:disabled { opacity: 0.45; cursor: not-allowed; }
}

.v-ds-button--primary { background: var(--ds-color-action-primary); color: var(--ds-color-action-on-primary); }
.v-ds-button--accent { background: var(--ds-color-action-accent); color: var(--ds-color-action-on-accent); }
.v-ds-button--neutral { background: var(--ds-color-action-neutral); color: var(--ds-color-action-on-neutral); }
.v-ds-button--outline { border-color: var(--ds-color-border-brand); background: transparent; color: var(--ds-color-text-brand); }

.v-ds-button--m { min-height: var(--ds-size-control-m); padding-inline: var(--ds-space-inset-l); }
.v-ds-button--l { min-height: var(--ds-size-control-l); }
.v-ds-button--xl { min-height: var(--ds-size-control-xl); }

.v-ds-button--width-wide { width: var(--ds-size-button-wide); }
.v-ds-button--width-fill { width: 100%; }
</style>
