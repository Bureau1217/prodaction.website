# Figma ↔ code

Fichier `NxvKvdwgTWu8ZDpz5hgvnh`. La page « Export » (section V1, 1033:1699) fait foi pour le format large. Les formats étroits viennent de « Maquette finalisation » (885:82 à 885:439).

## État du fichier au 28 décembre 2026

- Aucun composant Figma : tout est en calques. Code Connect n'est donc pas utilisable pour l'instant.
- Page « Export » : les couleurs sont liées aux primitives (`color/petrol`…), jamais à la collection « Thème ». Passer de Rose à Orange n'y change rien.
- Page « Export » : aucun des 369 paddings et écarts relevés n'est lié à une variable `space/*`.
- 20 textes sur 241 n'ont pas de style.

## Renommages

| Figma | Code | Raison |
|---|---|---|
| Texte/M (23 px) | `lead` | « M » est plus grand que « L » (18) et « XL » (20) |
| Texte/L | `body` | nom d'usage |
| Texte/Accent | `button-plain` | sert aux boutons du bandeau cookies |
| Titre/H1…H4 | `title-page`, `title-panel`, `title-item`, `title-detail` | le niveau HTML dépend de la page, pas du style |
| accent | `surface.selected`, `action.accent`, `surface.menu` | un seul nom couvrait trois usages |
| status/* | `reference.color.green-700`… puis `status.*` | séparer la teinte de l'usage |
| Texte/XL, Texte/S | non repris | absents de la page « Export » |

## Écarts assumés

| Sujet | Maquette | Code |
|---|---|---|
| Padding des pastilles | 18 px (large), 16 px (étroit) | 16 px |
| Padding des boutons | 18, 22 ou 24 px | 16 ou 24 px |
| Bande et pastille courante, format étroit | rose | pétrole, comme sur « Export », plus récent |
| Logo de l'accueil, format étroit | rose | blanc, comme sur « Export » |
| Étiquette du curseur | variable orange, calque rose | rose |
| Libellés de panneau, thème orange | orange sur rose (1,6:1) | pétrole |
| Photos d'une fiche, format étroit | points | flèches et compteur |
| Glyphes → ↓ ▴ ✕ | caractères de police | icônes SVG |
| Animations | non définies | 150 ms et 800 ms |
| Déplacement de la bande | non défini | glissement de 800 ms, départ et arrivée progressifs, y compris d'une page à l'autre (View Transitions) |
| Étiquette du curseur, accueil | « 07 — Ensemble Oro » | nom seul, sans numéro ni tiret (choix du client) |
| Changement de photo, accueil | non défini | coupe franche, sans fondu (choix du client) |
| Logo sur photo claire, accueil | noir (848:83) | noir si « Photo claire » est coché dans le Panel |

## Contrastes à arbitrer

- Exemple dans un champ vide (`text.placeholder`) : 2,8:1 pour 4,5:1 requis.
- Thème orange, pétrole sur orange : 4,26:1 pour 4,5:1 requis.
