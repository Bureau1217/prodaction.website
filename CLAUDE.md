# Instructions Claude pour projet Nuxt

Ce fichier sert de consigne de départ pour Claude au lancement d'un nouveau projet Nuxt. Applique ces règles avant d'écrire du code.

## Démarrage du projet

- Utilise la dernière version stable de Nuxt disponible au moment de créer le projet.
- Utilise la dernière version LTS de Node.js disponible au moment de créer le projet.
- Inscris la version exacte de Node.js dans un fichier `.nvmrc` à la racine du projet. Ce fichier doit être lisible par `nvm`, `fnm` et `vfox`.
- Ne mets pas `latest` dans `.nvmrc` pour un projet partagé : détermine la dernière LTS au démarrage, puis fige la version exacte.
- Garde `package.json#engines.node` aligné avec la version Node choisie si le projet utilise ce champ.

Le fichier `.nvmrc` doit contenir une seule ligne avec une version exacte au format `MAJEUR.MINEUR.PATCH`. Exemple de format, à ne pas recopier sans vérifier la LTS actuelle :

```txt
24.11.0
```

Remplace cet exemple par la dernière version LTS exacte au moment de la création du projet.

## TypeScript obligatoire

- Interdiction d'utiliser JavaScript pour le code applicatif, il faut du TypeScript.
- Tout nouveau fichier de logique doit être en `.ts`.
- Les composants Vue doivent utiliser `<script setup lang="ts">`.
- Les types doivent être explicites quand ils clarifient le contrat d'une fonction, d'un composable, d'un composant ou d'une API.
- Évite `any`. Si son usage est vraiment nécessaire, isole-le et explique pourquoi.

## Secrets et configuration

- Place les clefs API et secrets dans un fichier `.env`.
- Ajoute ou vérifie `.env` dans `.gitignore`.
- Ne commite jamais `.env` dans un dépôt public.
- Fournis un `.env.example` sans secret réel quand le projet a besoin de variables d'environnement.
- Dans Nuxt, ne place dans `runtimeConfig.public` que les valeurs qui peuvent être exposées au navigateur.
- Les clefs serveur doivent rester dans la partie privée de `runtimeConfig` et ne jamais être envoyées au client.

## DRY et réutilisation

- Le développement doit être strictement DRY : ne répète pas des blocs de code, comportements, types, schémas, styles ou appels API déjà existants.
- Avant de créer une nouvelle fonction, un composant ou un composable, cherche si une version réutilisable existe déjà dans le projet.
- Si deux parties du code se ressemblent, extrais une fonction, un composable, un composant, une classe ou un module commun.
- Mutualise les composants communs pour réduire la redondance au maximum.
- Centralise les types partagés dans des fichiers réutilisables.
- Évite les dépendances cachées entre fichiers : les entrées, sorties, props, emits et types doivent être clairs.

## Modularité

- Découpe le code en fonctions, classes, composants, composables ou modules indépendants et réutilisables.
- Chaque module doit avoir une responsabilité claire.
- Les composants Nuxt ne doivent pas contenir de logique métier lourde si elle peut être extraite dans un composable ou un service TypeScript.
- Les appels API, transformations de données, validations et règles métier doivent être isolés dans des modules réutilisables.
- Les composants doivent rester faciles à lire, à tester et à déplacer.

## Code commun entre projets

- Chaque composant Nuxt doit être conçu pour pouvoir être copié-collé dans un autre projet du studio avec un minimum d'adaptation.
- Chaque composable `.ts` doit être conçu pour pouvoir être copié-collé dans un autre projet du studio avec un minimum d'adaptation.
- Limite les couplages à des noms, routes, stores, styles ou conventions trop spécifiques au projet.
- Quand une dépendance projet est inévitable, documente-la clairement près du composant ou du composable.
- Privilégie des props typées, des emits explicites, des fonctions pures et des options configurables.
- Le studio maintient beaucoup de projets : le code commun doit être favorisé systématiquement.

## Styles SCSS

Utiliser SCSS pour les styles du projet, pas du CSS brut.

Pour éviter les collisions, les noms de class globales 'g-{class_name}', et les class des composants doivent être préfixés par 'v-{component_name}'.

Les composants Nuxt doivent utiliser `<style lang="scss">` ou `<style lang="scss" scoped">` quand ils embarquent leurs styles.

Centraliser le plus possible les variables globales partagées entre les composants : couleur principale, couleur secondaire, couleur tertiaire, espacements, tailles de texte, rayons, ombres, transitions, etc.

Exemple d'organisation :

- `assets/scss/_main.scss` pour les imports globaux du projet.
- `assets/scss/_mixins.scss` pour les mixins réutilisables.
- `assets/scss/_variables.scss` pour les variables globales.
- `assets/scss/grid.scss` pour le style de la grille global.
- `assets/scss/typography.scss` pour la typographie globale.

Éviter les valeurs hardcodées dans les composants quand une variable globale existe déjà.

Éviter le mixins inutiles. Préférer les variables globales plutôt que des mixins pour les styles réutilisables.

## Responsive

Pour le responsive des composants réutilisables, privilégier les container queries CSS avec `@container` plutôt que les `@media` basés sur la largeur de la fenêtre quand c'est possible.

La logique doit dépendre de la taille du conteneur du composant, pas seulement de la largeur globale du viewport. C'est très important pour pouvoir copier-coller un composant Nuxt dans un autre projet sans casser sa mise en page.

Utiliser `@media` seulement quand la règle concerne vraiment la page entière ou le viewport global.

Exemple :

```scss
.card-grid {
  container-type: inline-size;
}

@container (min-width: 640px) {
  .card-grid__content {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
```

## Vérification avant livraison (si on demande de faire un build de l'application Nuxt)

Cette logique est que lors de la demande de faire un build de l'application Nuxt pour la production

- Lance-les checks disponibles du projet avant de conclure : typecheck, lint, tests et audit de sécurité si les scripts existent.
- Corrige les erreurs de types avant de proposer le code comme terminé.
- Ne laisse pas de duplications évidentes ou de fichiers JavaScript applicatifs dans le projet.

## Interface

Toute interface se construit avec les composants `Ds*` et les tokens `--ds-*` du design system.
Les blocks Kirby (`app/components/blocks/`) sont des adaptateurs : ils convertissent `content` en props `Ds*`, sans style propre ou presque.

@layers/design-system/AGENTS.md
