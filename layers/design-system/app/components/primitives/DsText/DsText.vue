<template>
  <component
    :is="as"
    class="v-ds-text"
    :class="[`g-ds-${variant}`, `v-ds-text--${tone}`]"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
import type { DsTextVariant } from '../../../design-system/tokens.generated'

withDefaults(defineProps<{
  /** Style de texte. La liste vient de tokens/typography.tokens.json. */
  variant?: DsTextVariant
  /** Balise HTML. Le niveau de titre dépend de la page, pas du style. */
  as?: string
  /** `inherit` prend la couleur de la surface parente. */
  tone?: 'inherit' | 'primary' | 'muted' | 'subtle' | 'brand' | 'label'
}>(), { variant: 'body', as: 'p', tone: 'inherit' })
</script>

<style lang="scss" scoped>
.v-ds-text { margin: 0; }
.v-ds-text--inherit { color: inherit; }
.v-ds-text--primary { color: var(--ds-color-text-primary); }
.v-ds-text--muted { color: var(--ds-color-text-muted); }
.v-ds-text--subtle { color: var(--ds-color-text-subtle); }
.v-ds-text--brand { color: var(--ds-color-text-brand); }
.v-ds-text--label { color: var(--ds-color-text-on-panel-label); }
</style>
