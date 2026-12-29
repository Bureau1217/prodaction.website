// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/scss/_main.scss'],

  app: { head: { htmlAttrs: { lang: 'fr-CH' } } },

  runtimeConfig: {
    public: {
      siteUrl: '', // NUXT_PUBLIC_SITE_URL   ex. https://www.example.com, pour les adresses canoniques et le plan du site
    },
    // Server-only : surchargé par les variables d'environnement NUXT_KIRBY_*
    kirby: {
      url: '', // NUXT_KIRBY_URL      ex. https://cms.example.com
      token: '', // NUXT_KIRBY_TOKEN    Bearer, = KIRBY_API_TOKEN côté CMS
    },
  },
})
