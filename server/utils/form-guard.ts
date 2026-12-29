import { useRuntimeConfig } from 'nitro/runtime-config'

/**
 * Protection anti-spam sans captcha, reprise de jav.website.
 * Le navigateur demande un jeton signé et daté à l'ouverture du formulaire :
 * un robot qui poste directement n'en a pas, et un envoi immédiat est refusé.
 */

/** Temps minimal entre l'ouverture du formulaire et l'envoi. */
const MIN_FILL_TIME_MS = 3_000
/** Au-delà, le jeton expire. */
const MAX_TOKEN_AGE_MS = 24 * 60 * 60 * 1000

/** Signature HMAC en hexadécimal. */
async function sign(payload: string): Promise<string> {
  const { formSecret, resend } = useRuntimeConfig()
  // À défaut de NUXT_FORM_SECRET, la clé Resend est déjà un secret du serveur.
  const secret = formSecret || resend.apiKey
  if (!secret) throw new Error('Secret de formulaire manquant (NUXT_FORM_SECRET)')

  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(`form-guard:${secret}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
  return Array.from(new Uint8Array(signature), byte => byte.toString(16).padStart(2, '0')).join('')
}

/** Compare sans révéler, par le temps de réponse, où les textes diffèrent. */
function isSameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let difference = 0
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return difference === 0
}

export async function createFormToken(): Promise<string> {
  const payload = `${Date.now()}.${crypto.randomUUID()}`
  return `${payload}.${await sign(payload)}`
}

/** Raison du refus, ou `null` si le jeton est bon. */
export async function formTokenProblem(token: unknown): Promise<string | null> {
  const [issuedAt, nonce, signature, ...rest] = typeof token === 'string' ? token.split('.') : []
  if (!issuedAt || !nonce || !signature || rest.length) return 'jeton absent ou malformé'
  if (!isSameText(signature, await sign(`${issuedAt}.${nonce}`))) return 'signature invalide'

  const age = Date.now() - Number(issuedAt)
  if (age < MIN_FILL_TIME_MS) return 'envoi trop rapide'
  if (age > MAX_TOKEN_AGE_MS) return 'jeton expiré'
  return null
}

/** Un nom ou un téléphone ne contient jamais de lien chez un vrai visiteur. */
export function containsLink(...values: unknown[]): boolean {
  return values.some(value => typeof value === 'string' && /https?:\/\/|www\.|<a\s|\[url/i.test(value))
}
