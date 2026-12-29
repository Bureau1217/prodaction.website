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
      />
      <DsTextField
        label="Structure"
        name="organization"
        autocomplete="organization"
        placeholder="Compagnie, collectif, association…"
      />
      <div class="v-ds-form__pair">
        <DsTextField
          label="E-mail"
          name="email"
          type="email"
          autocomplete="email"
          placeholder="nom@exemple.ch"
          required
        />
        <DsTextField
          label="Téléphone"
          name="phone"
          type="tel"
          autocomplete="tel"
          placeholder="Optionnel"
        />
      </div>
      <DsSelect
        v-model="type"
        label="Type de demande"
        name="type"
        placeholder="Choisir un type de demande"
        required
        :options="REQUEST_TYPES"
        :error="errors.type"
      />
      <DsTextField
        label="Message"
        name="message"
        placeholder="Quelques mots sur votre projet : calendrier, budget estimé, besoins…"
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
    </DsForm>
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockFormContent } from '#shared/types/kirby-blocks'

/** Champs repris de la maquette Contact : le blueprint form.yml ne contient qu'un titre. */
defineProps<{
  content: KirbyBlockFormContent
}>()

const REQUEST_TYPES = [
  { value: 'devis', label: 'Demande de devis' },
  { value: 'administration', label: 'Administration & comptabilité' },
  { value: 'budget', label: 'Budget & recherche de fonds' },
  { value: 'diffusion', label: 'Diffusion & tournées' },
  { value: 'conseil', label: 'Accompagnement & conseil' },
  { value: 'intranet', label: 'Accès à l’intranet / notes de frais' },
  { value: 'autre', label: 'Autre demande' },
]

const { type, file, pending, status, errors, submit } = useContactForm()
</script>
