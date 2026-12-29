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
    // Server-only : surchargé par les variables d'environnement indiquées
    kirby: {
      url: '', // NUXT_KIRBY_URL      ex. https://cms.example.com
      token: '', // NUXT_KIRBY_TOKEN    Bearer, = KIRBY_API_TOKEN côté CMS
    },
    resend: {
      apiKey: '', // NUXT_RESEND_API_KEY   envoi des mails du formulaire de contact
    },
    mailFrom: '', // NUXT_MAIL_FROM     ex. prod’action <site@example.com>, domaine vérifié dans Resend
    formSecret: '', // NUXT_FORM_SECRET   signe les jetons anti-spam ; vide : dérivé de la clé Resend
  },
})
