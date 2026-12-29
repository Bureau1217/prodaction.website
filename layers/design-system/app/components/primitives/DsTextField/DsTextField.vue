<template>
  <DsField
    :class="{ 'v-ds-text-field__grow': multiline }"
    :label="label"
    :control-id="id"
    :error-id="`${id}-error`"
    :required="required"
    :error="error"
  >
    <textarea
      v-if="multiline"
      :id="id"
      v-model="model"
      class="v-ds-text-field v-ds-text-field--multiline g-ds-body"
      rows="1"
      :name="name"
      :placeholder="placeholder"
      :required="required"
      :autocomplete="autocomplete"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
    />
    <input
      v-else
      :id="id"
      v-model="model"
      class="v-ds-text-field g-ds-body"
      :type="type"
      :name="name"
      :placeholder="placeholder"
      :required="required"
      :autocomplete="autocomplete"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
    >
  </DsField>
</template>

<script lang="ts" setup>
defineProps<{
  label: string
  name: string
  type?: 'text' | 'email' | 'tel' | 'url'
  /** Champ de plusieurs lignes. */
  multiline?: boolean
  /** Un exemple de réponse, pas une consigne. */
  placeholder?: string
  required?: boolean
  /** Valeur HTML `autocomplete` : name, email, tel, organization… */
  autocomplete?: string
  error?: string
}>()

const model = defineModel<string>({ default: '' })
const id = useId()
</script>

<style lang="scss" scoped>
@use '../../../assets/scss/breakpoints.generated' as *;

.v-ds-text-field {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: var(--ds-radius-none);
  background: transparent;
  color: inherit;

  &::placeholder { color: var(--ds-color-text-placeholder); opacity: 1; }

  /* Le focus est porté par DsField, qui change de fond. Le trait garde un repère sans couleur. */
  &:focus-visible {
    outline: 0;
    box-shadow: inset 0 calc(var(--ds-border-width-focus) * -1) 0 var(--ds-color-text-on-selected);
  }

  &:focus::placeholder { color: var(--ds-color-text-muted); }
}

.v-ds-text-field__grow { flex: 1; grid-template-rows: auto minmax(0, 1fr); }
.v-ds-text-field--multiline { height: 100%; min-height: var(--ds-size-control-m); resize: none; }

@container ds-form (min-width: #{$ds-breakpoint-row}) {
  .v-ds-text-field__grow { flex: none; }
  .v-ds-text-field--multiline { height: auto; min-height: calc(var(--ds-size-textarea) - var(--ds-space-inset-xl)); resize: vertical; }
}
</style>
