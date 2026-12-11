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

const { data: page, error } = await useKirbyPage(slug)

if (error.value || !page.value) {
  await navigateTo('/erreur', { replace: true })
}

useSeoMeta({
    title: () => page.value?.title,
    ogTitle: () => page.value?.title,
})
</script>

<style lang="scss" scoped>
.v-index {
}
</style>
