<template>
  <DsField
    :label="label"
    :control-id="id"
    :error-id="`${id}-error`"
    :required="required"
    :error="error"
  >
    <div class="v-ds-file-field">
      <input
        :id="id"
        class="v-ds-file-field__input"
        type="file"
        :name="name"
        :accept="accept"
        :required="required"
        :aria-describedby="error ? `${id}-error` : `${id}-value`"
        @change="onChange"
      >
      <span
        :id="`${id}-value`"
        class="v-ds-file-field__value g-ds-body"
        :class="{ 'v-ds-file-field__value--empty': !file }"
      >{{ file?.name ?? placeholder }}</span>
    </div>
  </DsField>
</template>

<script lang="ts" setup>
withDefaults(defineProps<{
  label: string
  name: string
  placeholder?: string
  /** Types acceptés, ex. `.pdf`. Le poids est à vérifier côté serveur. */
  accept?: string
  required?: boolean
  error?: string
}>(), { placeholder: 'Ajouter un fichier' })

const file = defineModel<File | null>({ default: null })
const id = useId()

function onChange(event: Event): void {
  file.value = (event.target as HTMLInputElement).files?.[0] ?? null
}
</script>

<style lang="scss" scoped>
.v-ds-file-field { position: relative; }

/* L'input natif couvre la ligne : clic, dépôt de fichier et clavier restent natifs. */
.v-ds-file-field__input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
.v-ds-file-field__value { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.v-ds-file-field__value--empty { color: var(--ds-color-text-placeholder); }

.v-ds-file-field__input:focus-visible + .v-ds-file-field__value {
  box-shadow: inset 0 calc(var(--ds-border-width-focus) * -1) 0 var(--ds-color-text-on-selected);
  color: var(--ds-color-text-on-selected);
}
</style>
