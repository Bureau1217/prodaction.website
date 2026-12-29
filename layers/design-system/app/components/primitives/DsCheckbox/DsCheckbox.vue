<template>
  <label class="v-ds-checkbox g-ds-meta">
    <input
      v-model="model"
      class="v-ds-checkbox__input"
      type="checkbox"
      :name="name"
      :required="required"
    >
    <span><slot /></span>
  </label>
</template>

<script lang="ts" setup>
defineProps<{
  name: string
  required?: boolean
}>()

const model = defineModel<boolean>({ default: false })
</script>

<style lang="scss" scoped>
.v-ds-checkbox {
  display: flex;
  align-items: center;
  gap: var(--ds-space-inline-l);
  min-height: var(--ds-size-control-l);
  padding: var(--ds-space-inset-s) var(--ds-space-gutter-page);
  border-block-end: var(--ds-border-width-hairline) solid var(--ds-color-border-subtle);
  background: var(--ds-color-surface-page);
  color: var(--ds-color-text-primary);
  cursor: pointer;
}

.v-ds-checkbox__input {
  flex: none;
  width: var(--ds-size-icon-m);
  height: var(--ds-size-icon-m);
  margin: 0;
  border: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-none);
  appearance: none;
  cursor: pointer;

  &:checked {
    background: var(--ds-color-action-primary);
    box-shadow: inset 0 0 0 var(--ds-border-width-focus) var(--ds-color-surface-page);
  }

  &:focus-visible { outline: var(--ds-border-width-focus) solid var(--ds-color-border-focus-gap); }
}
</style>
