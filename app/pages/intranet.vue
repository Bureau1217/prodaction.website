<template>
  <DsSplitLayout class="v-page-intranet">
    <template #rail><SiteRail /></template>
    <template #nav><SiteNav /></template>

    <DsPageHeader
      title="Intranet"
      note="Espace artistes"
      lead="Bientôt, vos notes de frais et vos documents seront réunis ici."
    />
    <div class="v-page-intranet__body">
      <DsText>L’intranet est en préparation. En attendant, écrivez-nous pour une note de frais ou un document.</DsText>
      <DsButton
        to="/contact"
        width="wide"
        icon="arrow-right"
      >Nous écrire</DsButton>
    </div>
  </DsSplitLayout>
</template>

<script lang="ts" setup>
/**
 * Entrée de l'intranet, indépendante de Kirby. Page d'attente : la connexion et les
 * données viendront d'un service à part. Exclue des moteurs de recherche.
 */
await usePageSeo({ title: 'Intranet', noindex: true })
</script>

<style lang="scss" scoped>
.v-page-intranet__body {
  display: grid;
  gap: var(--ds-space-stack-l);
  justify-items: start;
  max-width: var(--ds-size-measure);
  padding: var(--ds-space-stack-l) var(--ds-space-gutter-page);
}
</style>
