<template>
  <div
    class="v-ds-field"
    :class="{ 'v-ds-field--active': active, 'v-ds-field--invalid': error }"
  >
    <component
      :is="controlId ? 'label' : 'span'"
      :id="labelId"
      class="v-ds-field__label g-ds-meta"
      :for="controlId"
    >{{ label }}<span
      v-if="required"
      aria-hidden="true"
    > *</span></component>
    <div class="v-ds-field__control">
      <slot />
      <p
        v-if="error"
        :id="errorId"
        class="v-ds-field__error g-ds-data"
      >{{ error }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  label: string
  /** `id` du champ natif, relié au libellé. */
  controlId?: string
  /** `id` du libellé, pour `aria-labelledby` quand le contrôle n'est pas natif. */
  labelId?: string
  errorId?: string
  required?: boolean
  error?: string
  /** Champ ouvert ou en cours de saisie. */
  active?: boolean
}>()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-field {
  position: relative;
  display: grid;
  padding-block: var(--ds-space-inset-s);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle);
  background: var(--ds-color-surface-page);
  color: var(--ds-color-text-primary);
  transition: background-color var(--ds-motion-feedback);
}

.v-ds-field__label { padding-inline: var(--ds-space-gutter-page); color: var(--ds-color-text-muted); }
.v-ds-field__control { min-width: 0; padding-inline: var(--ds-space-gutter-page); }
.v-ds-field__error { margin-block-start: var(--ds-space-stack-xs); color: var(--ds-color-status-danger); }
.v-ds-field--invalid { border-block-end-color: var(--ds-color-status-danger); }

.v-ds-field--active,
.v-ds-field:focus-within {
  background: var(--ds-color-surface-selected);

  .v-ds-field__label { color: var(--ds-color-text-on-selected); }
}

@container ds-form (min-width: #{$ds-breakpoint-row}) {
  .v-ds-field {
    grid-template-columns: var(--ds-size-field-label) minmax(0, 1fr);
    min-height: var(--ds-size-row);
    padding-block: 0;
  }

  .v-ds-field__label {
    padding-block: var(--ds-space-inset-l);
    padding-inline-end: var(--ds-space-inset-s);
    border-inline-end: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle);
  }

  .v-ds-field__control { padding-block: calc(var(--ds-space-inset-m) - var(--ds-border-width-hairline)); }
}
</style>
