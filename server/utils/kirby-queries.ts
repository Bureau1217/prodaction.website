import type { KqlQueryRequest, KqlSelect } from '#shared/types/kql'

/**
 * Seules requêtes que le site envoie à Kirby. Elles sont écrites ici, côté serveur :
 * le navigateur choisit une page, jamais une requête.
 */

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

/** Photo au format `preset`, déclaré dans `thumbs.presets` (prodaction.cms/site/config/config.php). */
const photoSelect = (preset: 'panel' | 'stage'): KqlSelect => ({ url: `file.thumb("${preset}").url`, alt: true, credit: true, focus: true })

const PAGE_SELECT: KqlSelect = {
  title: true,
  uri: true,
  intendedTemplate: true,
  description: true,
  // index, contact
  note: true,
  // index
  short_title: true,
  lead: true,
  aside: true,
  cta_label: true,
  cta_page: { query: 'page.cta_page.toPage', select: PAGE_LINK_SELECT },
  entries: {
    query: 'page.children.listed',
    select: {
      slug: true,
      title: true,
      meta: true,
      text: true,
      description: true,
      details_title: true,
      details: { query: 'page.details.toStructure', select: { label: true, value: true } },
      photos: { query: 'page.photos.toFiles', select: photoSelect('panel') },
      share_image: { query: 'page.photos.toFile', select: { url: 'file.thumb("share").url' } },
    },
  },
  // contact
  contacts: {
    query: 'page.contacts.toStructure',
    select: { label: true, value: true, is_name: 'structureItem.is_name.toBool', email: true },
  },
  callout_title: true,
  callout_text: true,
  // home
  slides: {
    query: 'page.slides.toStructure',
    select: { label: true, is_light: 'structureItem.is_light.toBool', photo: { query: 'structureItem.photo.toFile', select: photoSelect('stage') } },
  },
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

/** Menu, puis réglages communs (blueprint site.yml). */
const SITE_SELECT: KqlSelect = {
  // Le menu est la liste des pages publiées, dans l'ordre du Panel.
  menu: { query: 'site.children.listed', select: { title: true, uri: true, short_title: true } },
  title: true,
  description: true,
  // Image de partage par défaut : première photo de l'accueil.
  share_image: { query: 'site.find("home").slides.toStructure.first.photo.toFile', select: { url: 'file.thumb("share").url' } },
  email: true,
  instagram_url: true,
  linkedin_url: true,
}

/** Menu et réglages communs. */
export const kirbySiteQuery: KqlQueryRequest = { query: 'site', select: SITE_SELECT }

/** Adresse qui reçoit les demandes de contact, sinon l'e-mail général. Jamais envoyée au navigateur. */
export const kirbyContactRecipientQuery: KqlQueryRequest = {
  query: 'site',
  select: { email: true, form_email: { query: 'site.find("contact").form_email.value' } },
}

/** Page et ses blocks. `id` doit avoir été vérifié par `isKirbyPageId` : il entre dans la requête. */
export function kirbyPageQuery(id: string): KqlQueryRequest {
  return { query: `page("${id}")`, select: PAGE_SELECT }
}
