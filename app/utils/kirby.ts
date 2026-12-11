import type { KirbyPageLink } from '#shared/types/kirby-blocks'

/** Chemin front d'une page Kirby résolue (`uri` → `/uri`). */
export function kirbyPagePath(page: KirbyPageLink): string {
  return `/${page.uri.replace(/^\/+/, '')}`
}

/** Vrai si une chaîne optionnelle contient du texte. */
export function hasText(value: string | null | undefined): value is string {
  return typeof value === 'string' && value.trim().length > 0
}
