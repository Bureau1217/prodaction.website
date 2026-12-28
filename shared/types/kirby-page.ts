import type { KirbyBlockAny, KirbyPageLink } from './kirby-blocks'

/** Photo (blueprint files/photo.yml), déjà redimensionnée par Kirby. */
export interface KirbyPhoto {
  url: string
  alt: string
  /** Sans « © ». Vide si inconnu. */
  credit: string
  /** Point de recadrage choisi dans le Panel, ex. « 50% 30% ». Vide si non réglé. */
  focus: string
}

/** Fiche d'une page à index (blueprint pages/entry.yml). */
export interface KirbyEntry {
  slug: string
  title: string
  meta: string
  /** HTML produit par le champ `writer`. */
  text: string
  details: { label: string, value: string }[]
  photos: KirbyPhoto[]
}

/** Coordonnée de la page contact (blueprint pages/contact.yml). */
export interface KirbyContact {
  label: string
  /** Une ligne par retour à la ligne. */
  value: string
  is_name: boolean
  email: string
}

/**
 * Page Kirby telle que renvoyée par `useKirbyPage`. KQL applique le même select
 * à tous les templates : un champ absent du blueprint revient vide.
 */
export interface KirbyPage {
  title: string
  uri: string
  intendedTemplate: string
  description: string
  /** Champ `content` (type `blocks`). Templates default et home. */
  blocks: KirbyBlockAny[]
  /** Templates index et contact. */
  note: string
  /** Template index. */
  lead: string
  aside: string
  cta_label: string
  cta_page: KirbyPageLink | null
  entries: KirbyEntry[]
  /** Template contact. */
  contacts: KirbyContact[]
  callout_title: string
  callout_text: string
  /** Template home. */
  slides: { label: string, is_light: boolean, photo: KirbyPhoto | null }[]
}

/** Réglages communs (blueprint site.yml). Un champ non rempli est vide. */
export interface KirbySite {
  menu: KirbyPageLink[]
  intranet_url: string
  email: string
  instagram_url: string
  linkedin_url: string
}
