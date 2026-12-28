<template>
  <DsRail
    label="Bureau de gestion culturelle"
    :link="intranet"
    :social="social"
  />
</template>

<script lang="ts" setup>
const { intranet, social } = await useSiteLinks()
</script>
