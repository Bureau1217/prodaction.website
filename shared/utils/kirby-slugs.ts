/** Slug de la page d'accueil Kirby, affichée sur `/`. */
export const KIRBY_HOME_SLUG = 'home'

/** Slug de la page Kirby qui porte le texte de la page d'erreur (`app/error.vue`). */
export const KIRBY_ERROR_SLUG = 'error'

/**
 * Vrai si la valeur est un slug Kirby valide.
 * Protège aussi la requête KQL : aucun guillemet ne peut y être injecté.
 */
export function isKirbyPageId(value: string): boolean {
  return /^[a-z0-9][a-z0-9_-]*$/i.test(value)
}
