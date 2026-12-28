<template>
  <span class="v-ds-tag g-ds-data"><slot /></span>
</template>

<style lang="scss" scoped>
.v-ds-tag {
  display: inline-block;
  padding: var(--ds-space-inset-xs) var(--ds-space-inset-m);
  border: var(--ds-border-width-hairline) solid var(--ds-color-border-strong);
  border-radius: var(--ds-radius-control);
  background: var(--ds-color-surface-tag);
  color: var(--ds-color-text-on-tag);
  white-space: nowrap;
}
</style>
