<template>
  <DsStageLayout
    v-if="screen === 'accueil'"
    :slides="slides"
  >
    <template #rail><DsRail v-bind="rail" /></template>
    <template #nav><DsNav v-bind="nav" /></template>
    <template
      v-if="cookies"
      #banner
    >
      <DsCookieBanner
        @accept="cookies = false"
        @refuse="cookies = false"
      />
    </template>
  </DsStageLayout>

  <DsSplitLayout
    v-else-if="screen === 'services'"
    :open="service !== ''"
    panel-label="Détail du service"
  >
    <template #rail><DsRail v-bind="rail" /></template>
    <template #nav><DsNav v-bind="nav" /></template>
    <DsPageHeader
      title="Services"
      note="Tarifs indicatifs, offre sur demande"
      lead="Administration, finances, recherche de fonds, diffusion : nous accompagnons les compagnies à chaque étape de leurs projets. Choisissez un service pour en voir le détail."
    />
    <DsIndexList
      v-model="service"
      :items="services"
    >
      <template #detail="{ item }">
        <DsPanelContent :aria-label="item.title">
          <DsText>{{ serviceText }}</DsText>
          <DsDetailList :items="serviceDetail" />
          <DsButton
            :to="contactPath"
            variant="accent"
            width="fill"
            icon="arrow-right"
          >Demander un devis</DsButton>
        </DsPanelContent>
      </template>
    </DsIndexList>
    <DsText
      class="v-ds-screen__aside"
      variant="lead"
      tone="muted"
    >Les tarifs sont donnés à titre indicatif. Après un premier rendez-vous offert, on vous envoie une offre adaptée à la taille de votre structure.</DsText>
    <template #panel>
      <DsPanelContent :title="services.find(item => item.id === service)?.title ?? ''">
        <DsText>{{ serviceText }}</DsText>
        <DsDetailList :items="serviceDetail" />
        <DsButton
          :to="contactPath"
          variant="accent"
          width="wide"
          icon="arrow-right"
        >Demander un devis</DsButton>
      </DsPanelContent>
    </template>
  </DsSplitLayout>

  <DsSplitLayout
    v-else-if="screen === 'artistes' || screen === 'artiste'"
    :open="artist !== ''"
    :narrow="screen === 'artiste' ? 'panel' : 'index'"
    panel-label="Artiste"
  >
    <template #rail><DsRail v-bind="rail" /></template>
    <template #nav>
      <DsNav
        v-bind="nav"
        :current="links[1]?.to"
        :back="screen === 'artiste' ? { label: 'Artistes', to: links[1]?.to ?? '' } : undefined"
      />
    </template>
    <DsPageHeader
      title="Artistes accompagné·es"
      note="Compagnies, collectifs et associations"
      lead="Les compagnies, collectifs et artistes que nous accompagnons au quotidien en Suisse romande. Sélectionnez un nom pour découvrir le projet."
    />
    <DsIndexList
      v-model="artist"
      :items="artists"
    />
    <template #panel>
      <DsMediaViewer
        :items="artistPhotos"
        label="Photos de l’Ensemble Oro"
      />
      <DsPanelContent
        title="Ensemble Oro"
        below-media
        hint="Défiler pour lire la suite"
      >
        <DsText>Ensemble de musique contemporaine basé à Genève, Ensemble Oro mêle concert et théâtre musical. prod’action l’accompagne depuis 2020 sur la structuration de l’association, le bouclement des comptes et la recherche de fonds.</DsText>
      </DsPanelContent>
    </template>
  </DsSplitLayout>

  <DsSplitLayout
    v-else-if="screen === 'a-propos'"
    :open="person !== ''"
    panel-label="À propos"
  >
    <template #rail><DsRail v-bind="rail" /></template>
    <template #nav><DsNav v-bind="nav" /></template>
    <DsPageHeader
      title="À propos"
      note="Deux personnes, un bureau à Genève"
      lead="prod’action, ce sont deux personnes et une association basées à Genève. Découvrez qui nous sommes et notre façon de travailler."
    />
    <DsIndexList
      v-model="person"
      :items="about"
    />
    <DsText class="v-ds-screen__aside">On travaille à deux, avec une double expertise : la gestion d’un côté, la création et la diffusion de l’autre. Chaque compagnie a un interlocuteur, et des chiffres qu’elle comprend.</DsText>
    <template #panel>
      <DsMediaViewer
        :items="portraitPhoto"
        label="Portrait de Sophie Fontaine"
      />
      <DsPanelContent
        title="Sophie Fontaine"
        below-media
        hint="Défiler pour lire la suite"
      >
        <DsText>Sophie s’occupe de la recherche de fonds et de la diffusion : repérage des soutiens, rédaction des dossiers, relations avec les lieux et les festivals.</DsText>
      </DsPanelContent>
    </template>
  </DsSplitLayout>

  <DsSplitLayout
    v-else-if="screen === 'contact'"
    open
    narrow="stack"
    panel-label="Coordonnées"
  >
    <template #rail><DsRail v-bind="rail" /></template>
    <template #nav><DsNav v-bind="nav" /></template>
    <DsPageHeader
      title="Contact"
      note="Réponse sous 3 jours ouvrables"
    />
    <DsForm
      submit-label="Envoyer la demande"
      :status="status"
      @submit="status = 'Démonstration : rien n’a été envoyé.'"
    >
      <DsTextField
        v-model="form.name"
        label="Nom, prénom"
        name="name"
        autocomplete="name"
      />
      <DsTextField
        v-model="form.organization"
        label="Structure"
        name="organization"
        autocomplete="organization"
        placeholder="Compagnie, collectif, association…"
      />
      <DsTextField
        v-model="form.email"
        label="E-mail"
        name="email"
        type="email"
        autocomplete="email"
        placeholder="nom@exemple.ch"
      />
      <DsTextField
        v-model="form.phone"
        label="Téléphone"
        name="phone"
        type="tel"
        autocomplete="tel"
        placeholder="Optionnel"
      />
      <DsSelect
        v-model="form.type"
        label="Type de demande"
        name="type"
        required
        placeholder="Choisir un type de demande"
        :options="requestTypes"
      />
      <DsTextField
        v-model="form.message"
        label="Message"
        name="message"
        multiline
        placeholder="Quelques mots sur votre projet : calendrier, budget estimé, besoins…"
      />
      <DsFileField
        v-model="form.file"
        label="Pièce jointe"
        name="file"
        accept=".pdf"
        placeholder="Ajouter un dossier (PDF, 10 Mo max.)"
      />
      <DsCheckbox
        v-model="form.consent"
        name="consent"
        required
      >J’accepte que mes données soient utilisées pour répondre à ma demande</DsCheckbox>
    </DsForm>
    <template #panel>
      <DsDetailList
        class="v-ds-screen__contacts"
        :items="contacts"
        density="comfortable"
      />
      <div class="v-ds-screen__callout">
        <DsCallout
          title="Vous êtes accompagné·e ?"
          text="Vos notes de frais et documents passent par l’intranet."
        >
          <DsButton
            to="#intranet"
            variant="outline"
            size="m"
            icon="arrow-right"
          >Accéder à l’intranet</DsButton>
        </DsCallout>
      </div>
    </template>
  </DsSplitLayout>
</template>

<script lang="ts" setup>
import { about, artistPhotos, artists, contacts, intranet, links, portraitPhoto, requestTypes, serviceDetail, services, slides, social } from './fixtures'

const route = useRoute()
const screen = computed<string>(() => 'screen' in route.params ? String(route.params.screen) : '')

/** `?ouvert=0` ferme le panneau, `?theme=orange` change le thème : utile pour les captures. */
const isOpen = route.query.ouvert !== '0'
useHead({ title: 'Écran de référence', htmlAttrs: { 'data-ds-theme': route.query.theme === 'orange' ? 'orange' : undefined, 'lang': 'fr' } })

const service = ref(isOpen ? 'comptabilite' : '')
const artist = ref(isOpen ? 'oro' : '')
const person = ref(isOpen ? 'sophie' : '')
const cookies = ref(true)
const status = ref('')
const form = reactive({ name: 'Marie Dupont', organization: '', email: '', phone: '', type: '', message: '', file: null as File | null, consent: false })

const contactPath = links[3]?.to
const rail = computed(() => ({ label: 'Bureau de gestion culturelle', link: intranet, social, menu: { links, current: route.path, action: { label: 'Espace artistes · Intranet', to: intranet.to } } }))
const nav = computed(() => ({ links, current: route.path }))
const serviceText = 'Tenue des comptes tout au long de l’année, bouclement et préparation de la révision. Des chiffres lisibles, à présenter au comité comme aux fondations.'
</script>

<style lang="scss" scoped>
.v-ds-screen__aside { max-width: var(--ds-size-measure); padding: var(--ds-space-stack-l) var(--ds-space-gutter-page); }
.v-ds-screen__contacts { padding-block-start: var(--ds-space-stack-xl); }
.v-ds-screen__callout { padding: var(--ds-space-stack-l) var(--ds-space-gutter-panel); }
</style>
