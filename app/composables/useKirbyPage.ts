import type { MaybeRefOrGetter } from 'vue'
import type { KqlQueryRequest, KqlSelect } from '#shared/types/kql'
import type { KirbyPage } from '#shared/types/kirby-page'

/** Lien vers une page : forme `KirbyPageLink`. */
const PAGE_LINK_SELECT: KqlSelect = { title: true, uri: true }

/**
 * Contenu des blocks, calqué sur `prodaction.cms/site/blueprints/blocks/*.yml`.
 * KQL applique le même select à tous les blocks : un champ absent d'un block
 * revient vide (`""`, `[]` ou `null`). Les champs `pages` sont résolus ici
 * en `{ title, uri }`.
 */
const BLOCK_CONTENT_SELECT: KqlSelect = {
  // commun
  title: true,
  // text
  text: true,
  // links-of-page
  view: true,
  links: { query: 'block.links.toPages', select: PAGE_LINK_SELECT },
  more: { query: 'block.more.toPage', select: PAGE_LINK_SELECT },
  // list-of-entities
  entities: {
    query: 'block.entities.toStructure',
    select: {
      firstname: true,
      lastname: true,
      internal_link: { query: 'structureItem.internal_link.toPage', select: PAGE_LINK_SELECT },
      external_link: true,
    },
  },
  // expense-report-access
  platform_link: true,
  access_request_link: true,
}

const PAGE_SELECT: KqlSelect = {
  title: true,
  uri: true,
  intendedTemplate: true,
  blocks: {
    // Le champ s'appelle `content`, comme la méthode Kirby `page.content` :
    // `get("content")` est nécessaire pour atteindre le champ.
    query: 'page.content.get("content").toBlocks',
    select: {
      id: true,
      type: true,
      isHidden: true,
      content: { query: 'block', select: BLOCK_CONTENT_SELECT },
    },
  },
}

/**
 * Vrai si la valeur est un slug Kirby valide.
 * Protège aussi la requête KQL : aucun guillemet ne peut y être injecté.
 */
export function isKirbyPageId(value: string): boolean {
  return /^[a-z0-9][a-z0-9_-]*$/i.test(value)
}

/** Requête KQL d'une page par son id (slug) ; refuse un id invalide. */
export function kirbyPageQuery(id: string): KqlQueryRequest {
  if (!isKirbyPageId(id)) throw new Error(`Id de page Kirby invalide : "${id}"`)
  return { query: `page("${id}")`, select: PAGE_SELECT }
}

/**
 * Page Kirby et ses blocks ; `data` vaut `null` si la page n'existe pas
 * ou si l'id est invalide (aucune requête n'est alors envoyée).
 */
export function useKirbyPage(id: MaybeRefOrGetter<string>) {
  return useAsyncData<KirbyPage | null>(
    () => `kirby-page:${toValue(id)}`,
    () => {
      const pageId = toValue(id)
      return isKirbyPageId(pageId) ? $kql<KirbyPage | null>(kirbyPageQuery(pageId)) : Promise.resolve(null)
    },
  )
}
