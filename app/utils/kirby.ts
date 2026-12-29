import type { KirbyPageLink } from '#shared/types/kirby-blocks'
import { KIRBY_HOME_SLUG } from '#shared/utils/kirby-slugs'

/** Chemin front d'une page Kirby résolue (`uri` → `/uri`, accueil → `/`). */
export function kirbyPagePath(page: Pick<KirbyPageLink, 'uri'>): string {
  const uri = page.uri.replace(/^\/+/, '')
  return uri === KIRBY_HOME_SLUG ? '/' : `/${uri}`
}

/** Vrai si une chaîne optionnelle contient du texte. */
export function hasText(value: string | null | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

/** Champs Kirby lus par le code et non par un visiteur : leur valeur ne doit pas changer. */
const TECHNICAL_KEYS = new Set(['id', 'type', 'uri', 'url', 'slug', 'email', 'view', 'focus', 'intendedTemplate'])

/** Données Kirby prêtes à afficher : typographie française appliquée aux textes. */
export function kirbyTexts<T>(data: T): T {
  return withFrenchTypography(data, key => TECHNICAL_KEYS.has(key) || /_(?:url|link)$/.test(key))
}
