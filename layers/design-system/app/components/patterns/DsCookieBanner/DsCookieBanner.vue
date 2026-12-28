<template>
  <section
    class="v-ds-cookie-banner"
    aria-label="Cookies"
  >
    <p class="v-ds-cookie-banner__text g-ds-body">{{ text }}</p>
    <div class="v-ds-cookie-banner__actions">
      <DsButton
        variant="neutral"
        size="m"
        @click="emit('accept')"
      >Tout accepter</DsButton>
      <DsButton
        variant="neutral"
        size="m"
        @click="emit('manage')"
      >Gérer</DsButton>
      <DsButton
        variant="neutral"
        size="m"
        @click="emit('refuse')"
      >Tout refuser</DsButton>
    </div>
  </section>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  text?: string
}>(), { text: 'Nous utilisons des cookies' })

/** Le consentement est stocké par le projet, pas par le composant. */
const emit = defineEmits<{
  accept: []
  manage: []
  refuse: []
}>()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-cookie-banner {
  display: grid;
  gap: var(--ds-space-stack-m);
  padding: var(--ds-space-inset-l);
  border-radius: var(--ds-radius-banner);
  background: var(--ds-color-surface-banner);
  color: var(--ds-color-text-on-banner);
}

.v-ds-cookie-banner__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--ds-space-inline-xs);

  /* Les trois choix restent sur une ligne : aucun n'est relégué. */
  :deep(.v-ds-button) { flex: 1 0 auto; justify-content: center; padding-inline: var(--ds-space-inset-s); }
}

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-cookie-banner {
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-stack-xl);
    padding: var(--ds-space-inset-s) var(--ds-space-inset-s) var(--ds-space-inset-s) var(--ds-space-inset-2xl);
    border-radius: var(--ds-radius-control);
  }

  .v-ds-cookie-banner__actions :deep(.v-ds-button) { padding-inline: var(--ds-space-inset-l); }
}
</style>
