<template>
  <section class="v-block-expense-report-access">
    <DsCallout :title="hasText(content.title) ? content.title : labels.title">
      <div class="v-block-expense-report-access__actions">
        <DsButton
          v-if="hasText(content.platform_link)"
          :to="content.platform_link"
          target="_blank"
          size="m"
          icon="arrow-right"
        >{{ labels.platform }}</DsButton>

        <DsButton
          v-if="hasText(content.access_request_link)"
          :to="content.access_request_link"
          target="_blank"
          variant="outline"
          size="m"
          icon="arrow-right"
        >{{ labels.accessRequest }}</DsButton>
      </div>
    </DsCallout>
  </section>
</template>

<script lang="ts" setup>
import type { KirbyBlockExpenseReportAccessContent } from '#shared/types/kirby-blocks'

withDefaults(defineProps<{
  content: KirbyBlockExpenseReportAccessContent
  /** Libellés, à surcharger selon le projet ou la langue. `title` sert si le champ Titre est vide. */
  labels?: { title: string, platform: string, accessRequest: string }
}>(), {
  labels: () => ({
    title: 'Vous êtes accompagné·e ?',
    platform: 'Accéder à la plateforme',
    accessRequest: 'Demander un accès',
  }),
})
</script>

<style lang="scss" scoped>
.v-block-expense-report-access { padding: var(--ds-space-gutter-page); background: var(--ds-color-surface-panel); }
.v-block-expense-report-access__actions { display: flex; flex-wrap: wrap; gap: var(--ds-space-inline-s); }
</style>
