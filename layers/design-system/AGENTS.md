# Design system prod’action — consignes pour agents

Layer Nuxt autonome. Source visuelle : Figma `NxvKvdwgTWu8ZDpz5hgvnh`, page « Export » (1033:2).
Ces consignes complètent le `CLAUDE.md` du projet. En cas de doute, le `CLAUDE.md` prime.

## Avant de coder une interface

1. Lire `docs/components.md` (ou `registry.json`) : props, slots, quand utiliser, quand éviter.
2. Choisir dans cet ordre : layout, puis patterns, puis primitives. S'arrêter au premier niveau qui suffit.
3. Copier la structure de l'écran le plus proche dans `app/docs-pages/screen.vue`.
4. Terminer par `pnpm --dir layers/design-system run check`. Une erreur `✗` se corrige, elle ne se contourne pas.

## Quel composant ?

| Besoin | Composant |
|---|---|
| Page d'accueil | `DsStageLayout` |
| Toute autre page | `DsSplitLayout` |
| Titre de page | `DsPageHeader` |
| Liste qui ouvre un détail | `DsIndexList` |
| Contenu du panneau | `DsPanelContent` |
| Libellé / valeur | `DsDetailList` |
| Photos d'un panneau | `DsMediaViewer` |
| Fiche précédente / suivante, format étroit | `DsPager` |
| Orienter vers l'intranet | `DsCallout` |
| Formulaire | `DsForm` + `DsTextField`, `DsSelect`, `DsFileField`, `DsCheckbox` |
| Action | `DsButton` |
| Navigation | `DsNav`, jamais `DsPill` seul |
| Texte | `DsText` ; HTML de Kirby : `DsRichText` |

## Règles

- **Tokens.** Un style n'utilise que `var(--ds-…)` listé dans `docs/tokens.md`. Pas de hex, pas de px, pas de `font-size`.
- **Choisir par l'usage, pas par la valeur.** `--ds-color-surface-panel` et `--ds-color-action-primary` valent tous deux pétrole ; ils ne sont pas interchangeables, le thème orange les sépare.
- **Une surface, son texte.** Sur `surface-panel`, le texte est `text-on-panel`. Même règle pour `rail`, `selected`, `menu`, `banner`, `tag`, `media`.
- **Espacement.** `inset` : padding. `stack` : écart vertical. `inline` : écart horizontal. `gutter` : marge avec le bord d'une zone.
- **Marges extérieures.** Un composant n'a jamais de `margin` sur sa racine : le parent espace avec `gap`.
- **Dépendances.** Primitive ← pattern ← layout. Jamais vers le haut.
- **Responsive.** `@container ds-shell (min-width: #{$ds-breakpoint-shell})`, jamais `@media (width)`. Écrire le format étroit d'abord.
- **Données.** Les composants reçoivent des props simples (`app/types/ds.ts`). Aucun import Kirby, KQL ou store ici.
- **Fichiers `*.generated.*`, `registry.json`, `docs/tokens.md`, `docs/components.md`** : ne pas modifier à la main.

## Nommage

| Quoi | Forme | Exemple |
|---|---|---|
| Variable | `--ds-{catégorie}-{rôle}-{nom}` | `--ds-color-text-on-panel` |
| Composant | `Ds` + nom, même nom pour le dossier et le fichier | `DsIndexList` |
| Classe | `v-ds-{composant}__{élément}--{variante}` | `v-ds-index-list__row--selected` |
| Classe globale | `g-ds-{style de texte}` | `g-ds-lead` |
| Prop de variante | un nom d'usage, jamais une couleur | `variant="accent"`, pas `pink` |
| Booléen | un état lisible | `open`, `current`, `belowMedia` |

## Recettes

**Changer une couleur, un espacement, un style de texte.** Modifier `tokens/*.tokens.json`, puis `pnpm --dir layers/design-system run build`.

**Ajouter un token.** D'abord vérifier qu'aucun token sémantique n'a déjà cet usage. Sinon : valeur dans `reference`, alias dans `semantic` avec une `$description` d'usage, puis `build`. S'il s'agit d'un texte sur un fond, ajouter le couple dans `PAIRS` (`scripts/check.ts`).

**Ajouter un composant.** Seulement s'il sert deux fois ou s'il porte une interaction.
1. `app/components/{primitives|patterns|layouts}/DsNom/DsNom.vue`, props déclarées en ligne dans `defineProps<{ … }>()` avec un commentaire `/** */` quand le nom ne suffit pas.
2. `DsNom.meta.ts` à côté : `summary`, `use`, `avoid`, `figma`, `examples`.
3. `run build`, puis regarder `/design-system` à 390 et 1440 px, au clavier aussi.

**Construire une page depuis Kirby.** Lire `docs/kirby.md`. La conversion Kirby → props se fait dans `app/` du projet, pas ici.
