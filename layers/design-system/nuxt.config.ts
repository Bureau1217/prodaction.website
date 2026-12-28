import { fileURLToPath } from 'node:url'

const here = (path: string): string => fileURLToPath(new URL(path, import.meta.url))

/**
 * Layer Nuxt : chargé automatiquement car placé dans `layers/`.
 * Fournit les composants `Ds*`, le composable `useDsSlideshow` et les styles globaux `g-ds-*`.
 */
export default defineNuxtConfig({
  $meta: { name: 'design-system' },

  css: [here('./app/assets/scss/design-system.scss')],

  // Glissement de la bande et du panneau d'une page à l'autre (styles dans design-system.scss).
  experimental: { viewTransition: true },

  // Le nom du fichier est le nom du composant : `DsButton.vue` → `<DsButton>`, sans préfixe de dossier.
  components: [{ path: here('./app/components'), pathPrefix: false, pattern: '**/*.vue' }],

  hooks: {
    // Galerie et écrans de référence : développement uniquement, jamais en production.
    'pages:extend'(pages) {
      if (process.env.NODE_ENV === 'production') return
      pages.push(
        { name: 'ds-gallery', path: '/design-system', file: here('./app/docs-pages/gallery.vue') },
        { name: 'ds-screen', path: '/design-system/ecrans/:screen', file: here('./app/docs-pages/screen.vue') },
      )
    },
  },
})
