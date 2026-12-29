<template>
  <component
    :is="numbered ? 'ol' : 'ul'"
    class="v-ds-index-list"
  >
    <li
      v-for="(item, index) in items"
      :key="item.id"
    >
      <component
        :is="rowTag(item)"
        class="v-ds-index-list__row"
        :class="{ 'v-ds-index-list__row--selected': item.id === selected, 'v-ds-index-list__row--static': isStatic(item) }"
        v-bind="rowAttributes(item)"
        @click="select(item)"
      >
        <span
          class="v-ds-index-list__number g-ds-meta"
          aria-hidden="true"
        >{{ String(index + 1).padStart(2, '0') }}</span>
        <span class="v-ds-index-list__title g-ds-row">{{ item.title }}</span>
        <span
          v-if="item.meta"
          class="v-ds-index-list__meta g-ds-meta"
        >{{ item.meta }}</span>
        <DsIcon
          v-if="!isStatic(item)"
          class="v-ds-index-list__icon"
          :name="$slots.detail ? (item.id === selected ? 'minus' : 'plus') : 'arrow-right'"
        />
      </component>
      <div
        v-if="$slots.detail && item.id === selected"
        class="v-ds-index-list__detail"
      >
        <slot
          name="detail"
          :item="item"
        />
      </div>
    </li>
  </component>
</template>

<script lang="ts" setup>
import { NuxtLink } from '#components'
import type { DsIndexItem } from '../../../types/ds'

const props = defineProps<{
  items: DsIndexItem[]
  /** Liste ordonnée sémantiquement (`ol`). Les numéros visibles du format étroit restent décoratifs. */
  numbered?: boolean
  /** Liste de consultation : une ligne sans `to` n'est pas cliquable. */
  readonly?: boolean
}>()

defineSlots<{
  /** Détail déplié sous la ligne active, format étroit uniquement (accordéon). */
  detail?: (props: { item: DsIndexItem }) => unknown
}>()

/** `id` de la ligne active, vide si aucune. */
const selected = defineModel<string>({ default: '' })

const isStatic = (item: DsIndexItem): boolean => Boolean(props.readonly && !item.to)

function rowTag(item: DsIndexItem): typeof NuxtLink | string {
  if (item.to) return NuxtLink
  return isStatic(item) ? 'div' : 'button'
}

function rowAttributes(item: DsIndexItem): Record<string, unknown> {
  if (isStatic(item)) return {}
  return item.to
    ? { 'to': item.to, 'aria-current': item.id === selected.value ? 'true' : undefined }
    : { 'type': 'button', 'aria-expanded': item.id === selected.value }
}

/** Un second clic sur la ligne active la referme. */
function select(item: DsIndexItem): void {
  if (!item.to && !props.readonly) selected.value = item.id === selected.value ? '' : item.id
}
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-index-list { list-style: none; }

.v-ds-index-list__row {
  display: grid;
  grid-template: 'number title icon' auto 'number meta icon' auto / var(--ds-size-row-number) minmax(0, 1fr) auto;
  gap: var(--ds-space-stack-xs) 0;
  width: 100%;
  min-height: var(--ds-size-row);
  padding: var(--ds-space-inset-m) var(--ds-space-gutter-page) calc(var(--ds-space-inset-m) - var(--ds-border-width-hairline));
  border: 0;
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle);
  border-radius: var(--ds-radius-none);
  background: var(--ds-color-surface-page);
  color: var(--ds-color-text-primary);
  text-align: start;
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--ds-motion-feedback);
}

.v-ds-index-list__number { grid-area: number; padding-block-start: var(--ds-space-stack-xs); color: var(--ds-color-text-subtle); }
.v-ds-index-list__title { grid-area: title; }
.v-ds-index-list__meta { grid-area: meta; color: var(--ds-color-text-muted); }
.v-ds-index-list__icon { grid-area: icon; margin-block-start: var(--ds-space-stack-s); }

.v-ds-index-list__row--static { cursor: auto; }

.v-ds-index-list__row--selected {
  background: var(--ds-color-surface-selected);
  color: var(--ds-color-text-on-selected);

  .v-ds-index-list__number,
  .v-ds-index-list__meta { color: inherit; }
}

/* Au toucher, le survol resterait affiché sur la dernière ligne pressée. */
@media (hover: hover) {
  .v-ds-index-list__row:not(.v-ds-index-list__row--static):hover {
    background: var(--ds-color-surface-selected);

    .v-ds-index-list__number,
    .v-ds-index-list__meta { color: inherit; }
  }
}

.v-ds-index-list__detail { background: var(--ds-color-surface-panel); color: var(--ds-color-text-on-panel); }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-index-list__row { display: flex; align-items: baseline; gap: var(--ds-space-inline-l); }
  .v-ds-index-list__row--selected { color: var(--ds-color-text-primary); }
  .v-ds-index-list__title { flex: 1; }
  .v-ds-index-list__number,
  .v-ds-index-list__icon,
  .v-ds-index-list__detail { display: none; }
}
</style>
