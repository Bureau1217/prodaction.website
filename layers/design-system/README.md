# Design system prod’action

Layer Nuxt : tokens, 13 primitives, 13 patterns, 2 layouts. Nuxt le charge seul, car il est dans `layers/`.

- Galerie : `pnpm dev`, puis http://localhost:3000/design-system (absente en production)
- Écrans de référence : `/design-system/ecrans/{accueil,services,artistes,artiste,a-propos,contact}` ; options `?ouvert=0` et `?theme=orange`

```txt
tokens/                 source unique, à modifier
  reference             1. valeurs brutes de la charte
  semantic              2. usages (couleur, espacement, rayon…)
  component             3. dimensions propres aux composants
  typography            styles de texte complets
  theme-orange          ce que change le mode Orange
app/components/         primitives ← patterns ← layouts
app/docs-pages/         galerie et écrans de référence
scripts/                génération et contrôle
docs/                   tokens, composants, Figma, Kirby
AGENTS.md               consignes pour agents
registry.json           contrats lisibles par une machine
```

| Commande (depuis la racine du projet) | Effet |
|---|---|
| `pnpm --dir layers/design-system run build` | régénère les fichiers dérivés, puis contrôle |
| `pnpm --dir layers/design-system run check` | contrôle seul, sortie 1 en cas d'erreur (utilisable en CI) |

## Lien avec le projet

- `CLAUDE.md` (racine) importe `AGENTS.md`.
- `app/assets/scss/_variables.scss` : alias des tokens, pour les anciens styles `g-*`.
- `app/components/blocks/` : adaptateurs Kirby, voir `docs/kirby.md`.

## Police

Euclid Flex Ecal est sous licence et n'est pas dans le dépôt. Elle s'affiche si elle est installée sur le poste ; sinon les titres de page passent en Work Sans. Voir `app/assets/scss/_fonts.scss`.
