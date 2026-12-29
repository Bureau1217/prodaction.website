<template>
  <div class="v-ds-menu-bar g-ds-button">
    <button
      class="v-ds-menu-bar__toggle g-ds-button"
      type="button"
      aria-haspopup="dialog"
      :aria-expanded="open"
      @click="emit('toggle')"
    >
      {{ open ? 'Fermer' : 'Menu' }}
      <DsIcon
        v-if="open"
        name="close"
      />
    </button>
    <NuxtLink
      v-if="link"
      class="v-ds-menu-bar__link"
      :to="link.to"
    >
      <DsIcon
        class="v-ds-menu-bar__marker"
        name="dot"
      />
      {{ link.label }}
    </NuxtLink>
  </div>
</template>

<script lang="ts" setup>
import type { DsLink } from '../../../types/ds'

defineProps<{
  open?: boolean
  /** Accès intranet. */
  link?: DsLink
}>()

const emit = defineEmits<{ toggle: [] }>()
</script>

<style lang="scss" scoped>
.v-ds-menu-bar {
  display: flex;
  height: var(--ds-size-rail-bar);
  background: var(--ds-color-surface-rail);
  color: var(--ds-color-text-on-rail);
}

.v-ds-menu-bar__toggle,
.v-ds-menu-bar__link {
  display: flex;
  align-items: center;
  gap: var(--ds-space-inline-m);
  padding: 0 var(--ds-space-gutter-page);
  color: inherit;
  text-decoration: none;
}

.v-ds-menu-bar__toggle { flex: 1; border: 0; background: transparent; cursor: pointer; }
.v-ds-menu-bar__link { border-inline-start: var(--ds-border-width-hairline) solid var(--ds-color-border-strong); }
.v-ds-menu-bar__marker { color: var(--ds-color-text-on-rail-marker); }
</style>
