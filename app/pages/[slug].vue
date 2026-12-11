<template>
  <div class="v-index">
    <Blocks
      v-if="page"
      :title="page.title"
      :blocks="page.blocks"
    />
  </div>
</template>

<script lang="ts" setup>
const route = useRoute()
const slug = computed<string>(() => String(route.params.slug ?? ''))

/** Slug de la page d'erreur Kirby, cible des redirections. */
const ERROR_SLUG = 'erreur'

const { data: page, error } = await useKirbyPage(slug)

if (error.value || !page.value) {
  if (slug.value === ERROR_SLUG) {
    throw createError({
      status: error.value?.status ?? 404,
      statusText: `Page d'erreur "/${ERROR_SLUG}" introuvable dans Kirby`,
      fatal: true,
    })
  }

  await navigateTo(`/${ERROR_SLUG}`, { replace: true })
}

useSeoMeta({
    title: () => page.value?.title,
    ogTitle: () => page.value?.title,
    robots: 'index, follow',
})
</script>

<style lang="scss" scoped>
.v-index {
}
</style>
