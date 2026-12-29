<template>
  <BlocksBase
    type="form"
    :title="content.title"
    flush
  >
    <DsForm
      submit-label="Envoyer la demande"
      :pending="pending"
      :status="status"
      @submit="submit"
    >
      <DsTextField
        label="Nom, prénom"
        name="name"
        autocomplete="name"
        :error="errors.name"
      />
      <DsTextField
        label="Structure"
        name="organization"
        autocomplete="organization"
        placeholder="Compagnie, collectif, association…"
        :error="errors.organization"
      />
      <div class="v-ds-form__pair">
        <DsTextField
          label="E-mail"
          name="email"
          type="email"
          autocomplete="email"
          placeholder="nom@exemple.ch"
          :error="errors.email"
          required
        />
        <DsTextField
          label="Téléphone"
          name="phone"
          type="tel"
          autocomplete="tel"
          placeholder="Optionnel"
          :error="errors.phone"
        />
      </div>
      <DsSelect
        v-model="type"
        label="Type de demande"
        name="type"
        placeholder="Choisir un type de demande"
        required
        :options="CONTACT_REQUEST_TYPES"
        :error="errors.type"
      />
      <DsTextField
        label="Message"
        name="message"
        placeholder="Quelques mots sur votre projet : calendrier, budget estimé, besoins…"
        :error="errors.message"
        multiline
      />
      <DsFileField
        v-model="file"
        label="Pièce jointe"
        name="file"
        accept=".pdf"
        placeholder="Ajouter un dossier (PDF, 10 Mo max.)"
        :error="errors.file"
      />
      <DsCheckbox
        name="consent"
        required
      >J’accepte que mes données soient utilisées pour répondre à ma demande</DsCheckbox>
      <!-- Piège à robots : invisible, un visiteur ne le remplit jamais. -->
      <div hidden>
        <input
          :name="CONTACT_TRAP_FIELD"
          type="text"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
        >
      </div>
    </DsForm>
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockFormContent } from '#shared/types/kirby-blocks'
import { CONTACT_REQUEST_TYPES, CONTACT_TRAP_FIELD } from '#shared/utils/contact-form'

/** Champs repris de la maquette Contact : le blueprint form.yml ne contient qu'un titre. */
defineProps<{
  content: KirbyBlockFormContent
}>()

const { type, file, pending, status, errors, submit } = useContactForm()
</script>
