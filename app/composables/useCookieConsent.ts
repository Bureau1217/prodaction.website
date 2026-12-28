export type CookieConsent = 'accepted' | 'refused'

/** Choix du visiteur, gardé six mois. Vide tant qu'il n'a pas répondu. À lire avant de charger un outil de mesure. */
export function useCookieConsent() {
  return useCookie<CookieConsent | null>('cookie-consent', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 180,
    sameSite: 'lax',
  })
}
