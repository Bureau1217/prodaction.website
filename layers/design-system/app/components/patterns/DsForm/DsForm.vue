<template>
  <form
    class="v-ds-form"
    @submit.prevent="emit('submit', $event)"
  >
    <slot />
    <div class="v-ds-form__submit">
      <DsButton
        type="submit"
        size="xl"
        width="fill"
        icon="arrow-right"
        :disabled="pending"
      >{{ submitLabel }}</DsButton>
      <p
        class="v-ds-form__status g-ds-data"
        role="status"
      >{{ status }}</p>
    </div>
  </form>
</template>

<script lang="ts" setup>
defineProps<{
  submitLabel: string
  /** Envoi en cours : bloque le bouton. */
  pending?: boolean
  /** Message de résultat, annoncé aux lecteurs d'écran. */
  status?: string
}>()

/** La validation et l'envoi appartiennent au projet. */
const emit = defineEmits<{ submit: [event: Event] }>()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

/* Format étroit : si le parent donne une hauteur, le champ de plusieurs lignes prend la place libre. */
.v-ds-form { container: ds-form / inline-size; flex: 1; display: flex; flex-direction: column; }

/* Deux champs courts côte à côte en format étroit, l'un sous l'autre ensuite. */
.v-ds-form :slotted(.v-ds-form__pair) { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.v-ds-form__submit { padding: var(--ds-space-inset-m) var(--ds-space-gutter-screen) var(--ds-space-inset-xl); }
.v-ds-form__status { padding-block-start: var(--ds-space-stack-s); color: var(--ds-color-text-brand); }
.v-ds-form__status:empty { padding: 0; }

@container ds-form (min-width: #{$ds-breakpoint-row}) {
  .v-ds-form :slotted(.v-ds-form__pair) { grid-template-columns: minmax(0, 1fr); }
  .v-ds-form__submit { padding: var(--ds-space-inset-l) var(--ds-space-gutter-page); }
}
</style>
