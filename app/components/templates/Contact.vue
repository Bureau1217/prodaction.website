<template>
  <DsSplitLayout
    open
    narrow="stack"
    panel-label="Coordonnées"
  >
    <template #rail><SiteRail /></template>
    <template #nav><SiteNav :current="kirbyPagePath(page)" /></template>

    <DsPageHeader
      :title="page.title"
      :note="page.note"
    />
    <BlocksForm :content="{ title: null }" />

    <template #panel>
      <DsDetailList
        class="v-template-contact__list"
        :items="items"
        density="comfortable"
      />
      <div
        v-if="hasText(page.callout_title)"
        class="v-template-contact__callout"
      >
        <DsCallout
          :title="page.callout_title"
          :text="page.callout_text"
        >
          <DsButton
            v-if="intranet"
            :to="intranet.to"
            target="_blank"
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
import type { KirbyPage } from '#shared/types/kirby-page'

/** Page contact (blueprint pages/contact.yml) : formulaire et coordonnées. */
const props = defineProps<{
  page: KirbyPage
}>()

const { intranet } = await useSiteLinks()

const items = computed(() => props.page.contacts.map(contact => ({
  label: contact.label,
  value: contact.value.split('\n').filter(hasText),
  isName: contact.is_name,
  note: contact.is_name && hasText(contact.email) ? contact.email : undefined,
  href: contact.is_name && hasText(contact.email) ? `mailto:${contact.email}` : undefined,
})))
</script>

<style lang="scss" scoped>
.v-template-contact__list { padding-block-start: var(--ds-space-stack-l); }
.v-template-contact__callout { padding: var(--ds-space-stack-l) var(--ds-space-gutter-page); }
</style>
