<template>
  <section
    class="v-block-base"
    :class="type ? `v-block-base--${type}` : undefined"
  >
    <h2
      v-if="hasText(title)"
      class="v-block-base__title g-h2"
    >{{ title }}</h2>

    <div class="v-block-base__body">
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
/**
 * Enveloppe commune des blocks : titre optionnel + contenu.
 * Dépendance projet : `hasText` (app/utils/kirby.ts).
 */
defineProps<{
  title?: string | null
  /** Identifiant du block, utilisé comme modificateur de classe. */
  type?: string
}>()
</script>

<style lang="scss" scoped>
@use '~/assets/scss/_variables.scss' as *;

.v-block-base {
  container: block / inline-size;
  display: flex;
  flex-direction: column;
  gap: $space-md;
  margin-block: $space-lg;
}

.v-block-base__title {
  margin: 0;
}
</style>
