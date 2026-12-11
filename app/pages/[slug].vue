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

if (!isKirbyPageId(slug.value)) {
  showError({ statusCode: 404, statusMessage: 'Page introuvable' })
}

const { data: page, error } = await useKirbyPage(slug)

if (error.value) {
  showError({ statusCode: error.value.statusCode ?? error.value.status ?? 500, statusMessage: error.value.statusMessage ?? error.value.statusText })
}

if (!page.value) {
  showError({ statusCode: 404, statusMessage: 'Page introuvable' })
}

useSeoMeta({
    title: () => page.title,
    ogTitle: () => page.title,
})
</script>

<style lang="scss" scoped>
.v-index {
}
</style>
