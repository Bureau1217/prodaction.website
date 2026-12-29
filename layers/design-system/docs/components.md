<!-- GÉNÉRÉ depuis les .vue et .meta.ts — pnpm run build -->
# Composants

\* : prop obligatoire.

## Primitives

### DsButton
Bouton ou lien d’action.
- Utiliser : Déclencher une action ou mener à l’étape suivante. Une seule action primary par écran.
- Éviter : Navigation principale : utiliser DsPill dans DsNav. Icône seule : utiliser DsIconButton.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `variant` | `'primary' \| 'accent' \| 'outline' \| 'neutral'` | `'primary'` | primary : action de la page. accent : action dans un panneau. outline : secondaire. neutral : sur un bandeau. |
| `size` | `'m' \| 'l' \| 'xl'` | `'l'` |  |
| `width` | `'hug' \| 'wide' \| 'fill'` | `'hug'` | hug : largeur du texte. wide : 280 px. fill : toute la largeur. |
| `icon` | `DsIconName` |  | Icône à droite du texte. |
| `to` | `string` |  | Destination : rend un lien au lieu d'un bouton. |
| `type` | `'button' \| 'submit'` | `'button'` |  |
| `disabled` | `boolean` |  |  |

- Slots : `default`
- Figma : 1033:1928, 1033:2459, 1033:2537, 1033:2389

### DsCheckbox
Case à cocher sur une ligne.
- Utiliser : Consentement, option unique.
- Éviter : Choix parmi plusieurs : utiliser DsSelect.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `name` * | `string` |  |  |
| `required` | `boolean` |  |  |

- Modèle : `v-model : boolean`
- Slots : `default`
- Figma : 1033:2456

### DsField
Habillage d’un champ : libellé, contrôle, erreur. Empilé puis en deux colonnes.
- Utiliser : Construire un nouveau type de champ.
- Éviter : Champ texte : DsTextField. Liste : DsSelect. Fichier : DsFileField.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `label` * | `string` |  |  |
| `controlId` | `string` |  | `id` du champ natif, relié au libellé. |
| `labelId` | `string` |  | `id` du libellé, pour `aria-labelledby` quand le contrôle n'est pas natif. |
| `errorId` | `string` |  |  |
| `required` | `boolean` |  |  |
| `error` | `string` |  |  |
| `active` | `boolean` |  | Champ ouvert ou en cours de saisie. |

- Slots : `default`
- Figma : 1033:2412

### DsFileField
Ajout d’une pièce jointe.
- Utiliser : Un seul fichier par champ.
- Éviter : Plusieurs fichiers : non prévu par la maquette.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `label` * | `string` |  |  |
| `name` * | `string` |  |  |
| `placeholder` | `string` | `'Ajouter un fichier'` |  |
| `accept` | `string` |  | Types acceptés, ex. `.pdf`. Le poids est à vérifier côté serveur. |
| `required` | `boolean` |  |  |
| `error` | `string` |  |  |

- Modèle : `v-model : File | null`
- Figma : 1033:2452

### DsIcon
Icône décorative, couleur héritée.
- Utiliser : Accompagner un texte ou un bouton déjà étiqueté.
- Éviter : Icône cliquable : utiliser DsIconButton. SVG en ligne dans un composant : ajouter le tracé dans app/design-system/icons.ts.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `name` * | `DsIconName` |  |  |
| `size` | `'s' \| 'm' \| 'l'` | `'s'` | s 10 px, m 16 px, l 32 px. |

- Figma : 1033:1782, 1033:1804, 1033:1805

### DsIconButton
Bouton ou lien réduit à une icône.
- Utiliser : Réseaux sociaux (solid). Précédent et suivant sur une photo (bare).
- Éviter : Quand un texte tient dans la place disponible : utiliser DsButton.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `icon` * | `DsIconName` |  |  |
| `label` * | `string` |  | Nom accessible, obligatoire. |
| `to` | `string` |  |  |
| `variant` | `'solid' \| 'bare'` | `'solid'` | solid : rond blanc. bare : icône nue de 32 px, posée sur une photo. |

- Figma : 1033:1783, 1033:1804

### DsLogo
Logo prod’action, avec ou sans signature. Couleur héritée, largeur du parent.
- Utiliser : Accueil, pied de colonne, menu étroit, écran de chargement.
- Éviter : Recomposer le logo en texte. Signature sous 160 px de large : passer baseline à false.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `baseline` | `boolean` | `true` | Affiche « Bureau de gestion culturelle ». |
| `label` | `string` | `'prod’action - Bureau de gestion culturelle'` |  |

- Figma : 1033:2317, 1033:1743

### DsPill
Pastille de navigation, 30 px de haut.
- Utiliser : Entrée de navigation, bouton Menu / Fermer, retour.
- Éviter : Action de la page : utiliser DsButton. Étiquette non cliquable : utiliser DsTag.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `to` | `string` |  | Destination : rend un lien. Sans `to` : un bouton (ex. Menu). |
| `current` | `boolean` |  | Page en cours. |
| `icon` | `DsIconName` |  |  |

- Slots : `default`
- Figma : 1033:1704, 1033:1706

### DsRichText
HTML riche du champ writer de Kirby, avec la typographie du système.
- Utiliser : Contenu éditorial saisi dans le Panel.
- Éviter : Texte simple : utiliser DsText. Contenu saisi par un visiteur : risque d’injection.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `html` * | `string` |  | HTML de confiance produit par le champ `writer` de Kirby. Jamais une saisie de visiteur. |

- Figma : 1033:1808

### DsSelect
Liste déroulante à choix unique, utilisable au clavier.
- Utiliser : Choix parmi 4 options ou plus.
- Éviter : Oui / non : utiliser DsCheckbox. Navigation : utiliser DsNav.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `label` * | `string` |  |  |
| `name` * | `string` |  |  |
| `options` * | `DsOption[]` |  |  |
| `placeholder` | `string` | `'Choisir'` | Texte affiché avant tout choix. |
| `required` | `boolean` |  |  |
| `error` | `string` |  |  |

- Modèle : `v-model : string`
- Figma : 1033:2464, 1033:2411

### DsTag
Étiquette non cliquable, en minuscules.
- Utiliser : Nommer la photo survolée ou affichée sur l’accueil.
- Éviter : Élément cliquable : utiliser DsPill.
- Slots : `default`
- Figma : 1033:2367

### DsText
Texte stylé. Seul moyen d’appliquer un style typographique.
- Utiliser : Tout texte affiché : titre, chapeau, libellé, méta.
- Éviter : HTML riche venant de Kirby : utiliser DsRichText. Régler font-size ou font-weight en CSS : ajouter un style dans tokens/typography.tokens.json.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `variant` | `DsTextVariant` | `'body'` | Style de texte. La liste vient de tokens/typography.tokens.json. |
| `as` | `string` | `'p'` | Balise HTML. Le niveau de titre dépend de la page, pas du style. |
| `tone` | `'inherit' \| 'primary' \| 'muted' \| 'subtle' \| 'brand' \| 'label'` | `'inherit'` | `inherit` prend la couleur de la surface parente. |

- Slots : `default`
- Figma : 1033:1713, 1033:1716, 1033:1714

### DsTextField
Champ texte sur une ou plusieurs lignes.
- Utiliser : Nom, structure, e-mail, téléphone, message.
- Éviter : Choix dans une liste : utiliser DsSelect.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `label` * | `string` |  |  |
| `name` * | `string` |  |  |
| `type` | `'text' \| 'email' \| 'tel' \| 'url'` |  |  |
| `multiline` | `boolean` |  | Champ de plusieurs lignes. |
| `placeholder` | `string` |  | Un exemple de réponse, pas une consigne. |
| `required` | `boolean` |  |  |
| `autocomplete` | `string` |  | Valeur HTML `autocomplete` : name, email, tel, organization… |
| `error` | `string` |  |  |

- Modèle : `v-model : string`
- Figma : 1033:2412, 1033:2416, 1033:2428

## Patterns

### DsCallout
Encart blanc posé sur un panneau, avec une action.
- Utiliser : Orienter un public précis, ex. vers l’intranet.
- Éviter : Message d’erreur ou de succès. Plus d’un encart par panneau.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `title` * | `string` |  |  |
| `text` | `string` |  |  |

- Slots : `default`
- Figma : 1033:2534

### DsCookieBanner
Bandeau de consentement. Accepter et refuser ont le même poids.
- Utiliser : Slot banner de DsStageLayout ou DsSplitLayout.
- Éviter : Autres messages système.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `text` | `string` | `'Nous utilisons des cookies'` |  |

- Événements : `accept`, `manage`, `refuse`
- Figma : 1033:2387, 885:82

### DsCursorTag
DsTag qui suit la souris au-dessus d’une zone.
- Utiliser : Accueil, pour nommer la photo affichée.
- Éviter : Information indisponible ailleurs : l’étiquette n’existe ni au clavier ni au toucher.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `target` * | `HTMLElement \| null` |  | Zone suivie par l'étiquette. |

- Slots : `default`
- Figma : 1033:2367

### DsDetailList
Paires libellé / valeur sur un panneau.
- Utiliser : compact : format, tarif, interlocuteur. comfortable : personnes, adresse, horaires.
- Éviter : Sur fond blanc : les couleurs sont prévues pour surface.panel. Lignes cliquables : utiliser DsIndexList.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `items` * | `DsDetailItem[]` |  |  |
| `density` | `'compact' \| 'comfortable'` | `'compact'` | compact : fiche de service. comfortable : coordonnées, sur toute la largeur du panneau. |

- Figma : 1033:1912, 1033:2523

### DsForm
Conteneur de champs avec bouton d’envoi et message de résultat.
- Utiliser : Obligatoire autour des champs : il fournit le conteneur ds-form qui les met en colonnes. Deux champs courts côte à côte en format étroit : les entourer de `<div class="v-ds-form__pair">`.
- Éviter : Y écrire la logique d’envoi : elle va dans un composable du projet.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `submitLabel` * | `string` |  |  |
| `pending` | `boolean` |  | Envoi en cours : bloque le bouton. |
| `status` | `string` |  | Message de résultat, annoncé aux lecteurs d'écran. |

- Slots : `default`
- Événements : `submit`
- Figma : 1033:2411

### DsIndexList
Liste de lignes sélectionnables : le motif central du site.
- Utiliser : Services, artistes, équipe : tout index qui ouvre un détail. readonly : liste de noms dont certains n’ont pas de lien. Slot detail : accordéon en format étroit. Sans slot : la ligne mène à une page.
- Éviter : Paires libellé / valeur : utiliser DsDetailList.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `items` * | `DsIndexItem[]` |  |  |
| `numbered` | `boolean` |  | Liste ordonnée sémantiquement (`ol`). Les numéros visibles du format étroit restent décoratifs. |
| `readonly` | `boolean` |  | Liste de consultation : une ligne sans `to` n'est pas cliquable. |

- Modèle : `v-model : string`
- Slots : `detail`
- Figma : 1033:1717, 1033:1828, 885:275, 885:368

### DsMediaViewer
Photo légendée en tête de panneau, avec précédent et suivant.
- Utiliser : Photos d’une compagnie ou d’une personne. Une seule photo : les flèches disparaissent.
- Éviter : Photos plein écran de l’accueil : utiliser DsStageLayout.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `items` * | `DsMediaItem[]` |  |  |
| `label` * | `string` |  | Nom accessible, ex. « Photos de l’Ensemble Oro ». |

- Modèle : `v-model:index : number`
- Figma : 1033:1800, 1033:2119

### DsMenu
Menu plein écran du format étroit.
- Utiliser : Rendu par DsRail ; pas d’usage direct.
- Éviter : Toute autre fenêtre modale.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `links` * | `DsLink[]` |  |  |
| `current` | `string` |  |  |
| `action` | `DsLink` |  |  |
| `link` | `DsLink` |  | Accès intranet, repris dans la barre. |
| `social` | `DsSocialLink[]` |  |  |

- Modèle : `v-model:open : boolean`
- Figma : 1092:527

### DsMenuBar
Barre du format étroit : ouvre ou ferme le menu, et porte l’accès intranet.
- Utiliser : Rendue par DsRail en haut de page et par DsMenu sous la liste ; pas d’usage direct.
- Éviter : Le format large : la bande verticale de DsRail la remplace.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `open` | `boolean` |  |  |
| `link` | `DsLink` |  | Accès intranet. |

- Événements : `toggle`
- Figma : 1092:528

### DsNav
Navigation principale : pastilles en format large ; page en cours ou retour en format étroit, où le menu est dans DsRail.
- Utiliser : Une fois par page, dans le slot nav d’un layout.
- Éviter : Filtres ou onglets dans une page.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `links` * | `(DsLink & { shortLabel?: string })[]` |  | `shortLabel` sert à la pastille courante en format étroit. |
| `current` | `string` |  | `to` de la page en cours. |
| `back` | `DsLink` |  | Lien de retour, format étroit uniquement (fiche artiste). Prend la place de la page en cours. |
| `label` | `string` | `'Navigation principale'` |  |

- Figma : 1033:1703, 885:275, 885:338

### DsPageHeader
En-tête de page : titre, précision, chapeau, filet fort.
- Utiliser : Une fois par page, en tête de la colonne d’index. Porte le h1.
- Éviter : Titre du panneau : utiliser DsPanelContent.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `title` * | `string` |  |  |
| `titleAs` | `'h1' \| 'p'` | `'h1'` | `p` quand le h1 de la page est ailleurs, ex. la fiche ouverte dans le panneau. |
| `note` | `string` |  | Précision courte : à droite en format large, sous le titre en format étroit. |
| `lead` | `string` |  | Chapeau. Masqué en format étroit, comme dans la maquette. |

- Figma : 1033:1712, 1033:1715, 1033:2408

### DsPager
Liens texte vers la fiche précédente, à gauche, et la suivante, à droite. Format étroit uniquement.
- Utiliser : Dernier élément du panneau d’une fiche affichée seule : DsSplitLayout le place en bas.
- Éviter : Le format large : la liste reste visible à côté de la fiche. Changer de photo : c’est le rôle de DsMediaViewer.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `previous` * | `DsLink` |  | `label` : nom de la fiche, lu par les lecteurs d'écran. |
| `next` * | `DsLink` |  |  |
| `label` | `string` | `'Autres fiches'` | Nom accessible de la navigation. |


### DsPanelContent
Contenu d’un panneau : titre, puis texte, liste et action empilés.
- Utiliser : Tout contenu du slot panel, et le slot detail de DsIndexList.
- Éviter : Coordonnées pleine largeur : DsDetailList comfortable, directement dans le panneau.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `title` | `string` |  | Facultatif dans le slot `detail` de DsIndexList : la ligne porte déjà le titre. |
| `titleAs` | `'h1' \| 'h2'` | `'h2'` | `h1` quand la fiche est une page à part entière. |
| `belowMedia` | `boolean` |  | Contenu placé sous une photo : titre plus petit, marges réduites. |
| `hint` | `string` |  | Invitation à défiler, format large uniquement. |

- Slots : `default`
- Figma : 1033:1908, 1033:1806

### DsRail
Bande pétrole : signature verticale en format large, barre « Menu » en format étroit.
- Utiliser : Une fois par page, dans le slot rail d’un layout.
- Éviter : L’utiliser sans `menu` sur une page du site : le format étroit n’aurait plus de navigation.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `label` * | `string` |  | Signature affichée le long de la bande, format large uniquement. |
| `link` | `DsLink` |  | Accès intranet. |
| `social` | `DsSocialLink[]` |  | Dans la bande en format large, dans le menu en format étroit. |
| `menu` | `{ links: DsLink[], current?: string, action?: DsLink }` |  | Menu ouvert par la barre, format étroit uniquement. `current` : `to` de la page en cours. |

- Figma : 1033:1781, 885:275

### DsSocialLinks
Groupe d’icônes de contact et de réseaux.
- Utiliser : Bande verticale, menu étroit.
- Éviter : Partage de contenu.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `links` * | `DsSocialLink[]` |  |  |
| `direction` | `'row' \| 'column'` | `'row'` |  |

- Figma : 1033:1782

## Layouts

### DsSplitLayout
Écran partagé : index à gauche, bande, panneau à droite.
- Utiliser : Toutes les pages sauf l’accueil.
- Éviter : Accueil : utiliser DsStageLayout. L’imbriquer dans un autre layout.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `open` | `boolean` |  | Panneau ouvert. Fermé, l'index prend toute la largeur. |
| `narrow` | `'index' \| 'panel' \| 'stack'` | `'index'` | Format étroit : `index` ou `panel` seul (l'autre est une page à part ou un accordéon), `stack` empile les deux. |
| `panelLabel` | `string` | `'Détail'` | Nom accessible du panneau. |
| `homeTo` | `string` | `'/'` | Destination du logo. |

- Slots : `rail`, `nav`, `default`, `panel`, `banner`
- Figma : 1033:1700, 1033:1811, 1033:1932, 1033:2396

### DsStageLayout
Accueil plein écran : photos, logo, étiquette du curseur.
- Utiliser : Page d’accueil uniquement.
- Éviter : Toute page avec du texte à lire.

| Prop | Type | Défaut | Note |
|---|---|---|---|
| `slides` * | `(DsMediaItem & { id: string, label: string, light?: boolean })[]` |  | `label` : texte de l'étiquette, ex. « Ensemble Oro ». `light` : photo claire, le logo passe en noir en format large ; il reste blanc en format étroit. |
| `interval` | `number` | `5000` | Défilement automatique en ms, format large. 0 : aucun. |
| `narrowInterval` | `number` | `4000` | Défilement automatique en ms, format étroit. 0 : aucun. |

- Modèle : `v-model:index : number`
- Slots : `rail`, `nav`, `banner`
- Figma : 1033:2316, 885:82
