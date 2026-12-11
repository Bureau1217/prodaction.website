<template>
  <BlocksBase
    class="v-block-expense-report-access"
    type="expense-report-access"
    :title="content.title"
  >
    <div class="v-block-expense-report-access__actions">
      <NuxtLink
        v-if="hasText(content.platform_link)"
        class="g-button"
        :to="content.platform_link"
        external
        target="_blank"
      >{{ labels.platform }}</NuxtLink>

      <NuxtLink
        v-if="hasText(content.access_request_link)"
        class="g-button g-button--secondary"
        :to="content.access_request_link"
        external
        target="_blank"
      >{{ labels.accessRequest }}</NuxtLink>
    </div>
  </BlocksBase>
</template>

<script lang="ts" setup>
import type { KirbyBlockExpenseReportAccessContent } from '#shared/types/kirby-blocks'

withDefaults(defineProps<{
  content: KirbyBlockExpenseReportAccessContent
  /** Libellés des boutons, à surcharger selon le projet ou la langue. */
  labels?: { platform: string; accessRequest: string }
}>(), {
  labels: () => ({
    platform: 'Accéder à la plateforme',
    accessRequest: 'Demander un accès',
  }),
})
</script>

<style lang="scss" scoped>
@use '~/assets/scss/_variables.scss' as *;

.v-block-expense-report-access__actions {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}
</style>
