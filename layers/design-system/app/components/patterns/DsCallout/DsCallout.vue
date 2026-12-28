<template>
  <section class="v-ds-callout">
    <DsText
      variant="title-item"
      as="h2"
    >{{ title }}</DsText>
    <DsText
      v-if="text"
      variant="lead"
    >{{ text }}</DsText>
    <div
      v-if="$slots.default"
      class="v-ds-callout__action"
    >
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
defineProps<{
  title: string
  text?: string
}>()
</script>

<style lang="scss" scoped>
.v-ds-callout {
  display: grid;
  gap: var(--ds-space-stack-s);
  padding: var(--ds-space-inset-xl) var(--ds-space-inset-2xl) var(--ds-space-inset-2xl);
  background: var(--ds-color-surface-page);
  color: var(--ds-color-text-brand);
}

.v-ds-callout > :first-child { text-wrap: balance; }
.v-ds-callout__action { margin-block-start: var(--ds-space-stack-s); }
</style>
