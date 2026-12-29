<template>
  <dl
    class="v-ds-detail-list"
    :class="`v-ds-detail-list--${density}`"
  >
    <div
      v-for="item in items"
      :key="item.label"
      class="v-ds-detail-list__row"
    >
      <dt
        class="v-ds-detail-list__label"
        :class="density === 'compact' ? 'g-ds-label' : 'g-ds-meta'"
      >{{ item.label }}</dt>
      <dd :class="valueStyle(item)">
        <component
          :is="item.href && !item.note ? 'a' : 'span'"
          class="v-ds-detail-list__value"
          :href="item.note ? undefined : item.href"
        >
          <span
            v-for="line in lines(item)"
            :key="line"
            class="v-ds-detail-list__line"
          >{{ line }}</span>
        </component>
        <component
          :is="item.href ? 'a' : 'span'"
          v-if="item.note"
          class="v-ds-detail-list__value v-ds-detail-list__note g-ds-data"
          :href="item.href"
        >{{ item.note }}</component>
      </dd>
    </div>
  </dl>
</template>

<script lang="ts" setup>
import type { DsDetailItem } from '../../../types/ds'

const props = withDefaults(defineProps<{
  items: DsDetailItem[]
  /** compact : fiche de service. comfortable : coordonnées, sur toute la largeur du panneau. */
  density?: 'compact' | 'comfortable'
}>(), { density: 'compact' })

const lines = (item: DsDetailItem): string[] => Array.isArray(item.value) ? item.value : [item.value]

function valueStyle(item: DsDetailItem): string {
  if (props.density === 'compact') return 'g-ds-label'
  return item.isName ? 'g-ds-title-item' : 'g-ds-title-detail'
}
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-detail-list { color: var(--ds-color-text-on-panel); }
.v-ds-detail-list__row { display: grid; gap: var(--ds-space-inline-l); }
.v-ds-detail-list__label { color: var(--ds-color-text-on-panel-label); }
.v-ds-detail-list__value { display: block; color: inherit; text-decoration: none; overflow-wrap: anywhere; }
a.v-ds-detail-list__value:hover { text-decoration: underline; text-underline-offset: 0.2em; }
.v-ds-detail-list__line { display: block; }
.v-ds-detail-list__note { margin-block-start: var(--ds-space-stack-s); }

.v-ds-detail-list--compact .v-ds-detail-list__row {
  grid-template-columns: minmax(0, var(--ds-size-detail-label-narrow)) minmax(0, 2fr);
  gap: 0;
  padding-block: calc(var(--ds-space-inset-m) - var(--ds-border-width-hairline));
  border-block-start: var(--ds-border-width-hairline) solid var(--ds-color-border-on-panel);
}

.v-ds-detail-list--comfortable .v-ds-detail-list__row {
  grid-template-columns: minmax(0, var(--ds-size-contact-label)) minmax(0, 2fr);
  gap: 0;
  padding: var(--ds-space-inset-m) var(--ds-space-gutter-panel) var(--ds-space-inset-xl);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-on-panel);
}

.v-ds-detail-list--comfortable .v-ds-detail-list__label { padding-block-start: var(--ds-space-stack-xs); padding-inline-end: var(--ds-space-inset-xl); }

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-detail-list--compact .v-ds-detail-list__row {
    grid-template-columns: minmax(0, var(--ds-size-detail-label)) minmax(0, 2fr);
    padding-block: calc(var(--ds-space-inset-l) - var(--ds-border-width-hairline));
  }
}

@container ds-panel (max-width: #{$ds-breakpoint-row}) {
  .v-ds-detail-list--comfortable .v-ds-detail-list__row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--ds-space-stack-xs);
    padding-inline: var(--ds-space-gutter-page);
  }
}
</style>
