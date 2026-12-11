/**
 * Types des blocks Kirby (champ `blocks`), calqués sur les blueprints
 * `prodaction.cms/site/blueprints/blocks/*.yml`.
 *
 * Les champs `type: info` sont propres au Panel et ne sont pas exposés ici.
 *
 * Les champs `type: pages` sont attendus déjà résolus en `KirbyPageLink`
 * (titre + uri) : ils doivent être convertis côté Kirby/KQL avant d'arriver
 * au front, Kirby les renvoie sinon sous forme brute (`- page://uuid`).
 */

/** Forme générique d'un block renvoyé par `field.toBlocks().toArray()`. */
export interface KirbyBlock<TType extends string, TContent> {
  id: string
  type: TType
  isHidden: boolean
  content: TContent
}

/** Lien vers une page Kirby (champ `pages` résolu). */
export interface KirbyPageLink {
  title: string
  /** Chemin de la page, sans slash initial (ex. `equipe/contact`). */
  uri: string
}

/** Champ commun à tous les blocks : titre optionnel. */
export interface KirbyBlockTitled {
  title?: string | null
}

/* ---- text.yml ---------------------------------------------------------- */

export interface KirbyBlockTextContent extends KirbyBlockTitled {
  /** HTML produit par le champ `writer`. */
  text: string
}

/* ---- links-of-page.yml ------------------------------------------------- */

export const KIRBY_LINKS_OF_PAGE_VIEWS = ['list', 'cards', 'text'] as const
export type KirbyLinksOfPageView = (typeof KIRBY_LINKS_OF_PAGE_VIEWS)[number]

export interface KirbyBlockLinksOfPageContent extends KirbyBlockTitled {
  view: KirbyLinksOfPageView
  links: KirbyPageLink[]
  more?: KirbyPageLink | null
}

/* ---- list-of-entities.yml ---------------------------------------------- */

export interface KirbyEntity {
  firstname?: string | null
  lastname?: string | null
  internal_link?: KirbyPageLink | null
  external_link?: string | null
}

export interface KirbyBlockListOfEntitiesContent extends KirbyBlockTitled {
  entities: KirbyEntity[]
}

/* ---- form.yml ---------------------------------------------------------- */

export type KirbyBlockFormContent = KirbyBlockTitled

/* ---- expense-report-access.yml ----------------------------------------- */

export interface KirbyBlockExpenseReportAccessContent extends KirbyBlockTitled {
  platform_link?: string | null
  access_request_link?: string | null
}

/* ---- Union ------------------------------------------------------------- */

export interface KirbyBlockContentMap {
  'text': KirbyBlockTextContent
  'links-of-page': KirbyBlockLinksOfPageContent
  'list-of-entities': KirbyBlockListOfEntitiesContent
  'form': KirbyBlockFormContent
  'expense-report-access': KirbyBlockExpenseReportAccessContent
}

export type KirbyBlockType = keyof KirbyBlockContentMap

/** Union discriminée de tous les blocks connus. */
export type KirbyBlockAny = {
  [K in KirbyBlockType]: KirbyBlock<K, KirbyBlockContentMap[K]>
}[KirbyBlockType]
