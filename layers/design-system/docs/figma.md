# Figma ↔ code

Fichier `NxvKvdwgTWu8ZDpz5hgvnh`. La page « Export » (section V1, 1033:1699) fait foi pour le format large. Les formats étroits viennent de la section « mobile » (1092:800).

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
| Logo de l'accueil, format étroit | rose | toujours blanc, même si « Photo claire » est coché (choix du client) |
| Barre du haut, format étroit | rose, signature et pastille « Menu » dessous | pétrole, « Menu » dans la barre, qui glisse vers le bas avec le menu (choix du client) |
| Retour d'une fiche, format étroit | à gauche, sur la photo | à droite, à la place de la pastille de l'index ; la légende s'arrête avant (choix du client) |
| Bas d'une fiche, format étroit | non défini | liens « Précédent » et « Suivant » vers les fiches voisines (choix du client) |
| Formulaire de Contact, format étroit | plus haut que l'écran | tient dans un écran, e-mail et téléphone côte à côte (choix du client) |
| Tirets | longs | courts, corrigés aussi dans les textes de Kirby (choix du client) |
| Menu ouvert, format étroit | rose, texte pétrole | pétrole, texte blanc, bouton rose (choix du client) |
| Icônes de réseaux, menu étroit | orange sur blanc (2,2:1) | pétrole, comme sur « Export » |
| Texte d'une fiche, format étroit | 23 px, déborde sur les lignes suivantes | 18 px, comme en format large |
| Champs de Contact, format étroit | quatre champs | tous les champs, dont le consentement |
| Étiquette du curseur | variable orange, calque rose | rose |
| Libellés de panneau, thème orange | orange sur rose (1,6:1) | pétrole |
| Photos d'une fiche, format étroit | points | points ; toucher à gauche ou à droite, ou glisser |
| Glyphes → ↓ ▴ ✕ | caractères de police | icônes SVG |
| Animations | non définies | 150 ms et 800 ms |
| Déplacement de la bande | non défini | glissement de 800 ms, départ et arrivée progressifs, y compris d'une page à l'autre (View Transitions) |
| Étiquette du curseur, accueil | « 07 — Ensemble Oro » | nom seul, sans numéro ni tiret (choix du client) |
| Barre de progression, accueil étroit | en haut, étiquette fixe, consigne « Touchez… » | aucune barre ni consigne ; l'étiquette avance de gauche à droite avec les photos, toutes les 4 s (choix du client) |
| Logo de l'accueil étroit, hauteur | à 40 % | à égale distance de la barre du haut et de l'étiquette (choix du client) |
| Changement de photo, accueil | non défini | coupe franche, sans fondu (choix du client) |
| Logo sur photo claire, accueil | noir (848:83) | noir si « Photo claire » est coché dans le Panel |

## Contrastes à arbitrer

- Exemple dans un champ vide (`text.placeholder`) : 2,8:1 pour 4,5:1 requis.
- Thème orange, pétrole sur orange : 4,26:1 pour 4,5:1 requis.
