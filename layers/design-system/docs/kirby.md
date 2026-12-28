# Kirby → design system

Les blocks du projet (`app/components/blocks/*.vue`) sont des adaptateurs : ils reçoivent `content`, le convertissent et rendent un composant `Ds*`. `Blocks.vue` pose le cadre (`DsSplitLayout`, `DsRail`, `DsPageHeader`).

| Block Kirby | Rendu | Conversion |
|---|---|---|
| `text` | `DsRichText` | direct |
| `links-of-page` | `DsIndexList` ; vue `text` : liens en ligne | `{ id: uri, title, to: kirbyPagePath(link) }` |
| `list-of-entities` | `DsIndexList readonly` | `title` : prénom et nom ; `to` : lien interne, sinon externe |
| `form` | `DsForm` et ses champs | champs dans `Form.vue`, envoi dans `useContactForm` |
| `expense-report-access` | `DsCallout` + `DsButton` | `platform_link`, `access_request_link` |

## Pages

| Template Kirby | Composant (`app/components/templates/`) | Contenu |
|---|---|---|
| `home` | `Home.vue` dès qu'une photo est choisie, sinon `Blocks.vue` | `slides` |
| `index` | `EntryIndex.vue` | `note`, `lead`, `aside`, bouton, fiches enfants (`entry`) |
| `contact` | `Contact.vue` | formulaire, `contacts`, encart intranet |
| autre | `Blocks.vue` | blocks |
| `error` | `app/error.vue`, vrai code 404 | premier block texte |

- Une fiche a son URL : `/services/diffusion`. Seules les fiches et pages publiées (« Public ») sont affichées.
- Le menu est la liste des pages publiées, dans l'ordre du Panel (`useKirbySite`).
- Images : formats `panel` et `stage`, déclarés dans `site/config/config.php`. KQL refuse toute autre taille.
- Ajouter un champ : blueprint, puis `PAGE_SELECT` (`useKirbyPage.ts`), puis `KirbyPage` (`shared/types/kirby-page.ts`).

Reste à faire : route serveur `/api/contact`.

La vue `cards` de `links-of-page` n'a pas d'équivalent dans la maquette : elle s'affiche comme `list`.
