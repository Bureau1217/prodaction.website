<template>
  <DsRail
    label="Bureau de gestion culturelle"
    :link="intranet"
    :social="social"
    :menu="{ links: fullMenu, current, action: { ...intranet, label: 'Espace artistes · Intranet' } }"
  />
</template>

<script lang="ts" setup>
const route = useRoute()
const { fullMenu, intranet, social } = await useSiteLinks()

/** Page du menu en cours, y compris sur une de ses fiches : `/services/diffusion` → `/services`. */
const current = computed<string>(() => `/${route.path.split('/')[1] ?? ''}`)
</script>
