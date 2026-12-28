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
.v-ds-form { container: ds-form / inline-size; }
.v-ds-form__submit { padding: var(--ds-space-inset-l) var(--ds-space-gutter-page); }
.v-ds-form__status { padding-block-start: var(--ds-space-stack-s); color: var(--ds-color-text-brand); }
</style>
