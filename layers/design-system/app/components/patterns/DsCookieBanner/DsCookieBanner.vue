<template>
  <section
    class="v-ds-cookie-banner"
    aria-label="Cookies"
  >
    <p class="v-ds-cookie-banner__text">{{ text }}</p>
    <div class="v-ds-cookie-banner__actions">
      <DsButton
        variant="neutral"
        size="m"
        @click="emit('accept')"
      ><span class="v-ds-cookie-banner__wide">Tout accepter</span><span class="v-ds-cookie-banner__narrow">Accepter</span></DsButton>
      <DsButton
        variant="neutral"
        size="m"
        @click="emit('manage')"
      >Gérer</DsButton>
      <DsButton
        variant="neutral"
        size="m"
        @click="emit('refuse')"
      ><span class="v-ds-cookie-banner__wide">Tout refuser</span><span class="v-ds-cookie-banner__narrow">Refuser</span></DsButton>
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
@use '../../../assets/scss/type.generated' as type;

.v-ds-cookie-banner {
  display: grid;
  gap: var(--ds-space-stack-m);
  padding: var(--ds-space-inset-l);
  border-radius: var(--ds-radius-banner);
  background: var(--ds-color-surface-banner);
  color: var(--ds-color-text-on-banner);
}

.v-ds-cookie-banner__text { @include type.button-plain; }
.v-ds-cookie-banner__wide { display: none; }

.v-ds-cookie-banner__actions {
  display: flex;
  gap: var(--ds-space-inline-xs);

  /* Trois choix de même largeur, sur une ligne : aucun n'est relégué. */
  :deep(.v-ds-button) { flex: 1 1 0; justify-content: center; padding-inline: var(--ds-space-inset-s); }
}

@container ds-shell (min-width: #{$ds-breakpoint-shell}) {
  .v-ds-cookie-banner {
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-stack-xl);
    padding: var(--ds-space-inset-s) var(--ds-space-inset-s) var(--ds-space-inset-s) var(--ds-space-inset-2xl);
    border-radius: var(--ds-radius-control);
  }

  .v-ds-cookie-banner__text { @include type.body; }
  .v-ds-cookie-banner__wide { display: inline; }
  .v-ds-cookie-banner__narrow { display: none; }
  .v-ds-cookie-banner__actions :deep(.v-ds-button) { flex: none; padding-inline: var(--ds-space-inset-l); }
}
</style>
