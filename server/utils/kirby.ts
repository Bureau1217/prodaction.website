import { HTTPError } from 'nitro/h3'
import { useRuntimeConfig } from 'nitro/runtime-config'
import type { KqlQueryRequest } from '#shared/types/kql'

/**
 * Envoie une requête KQL à Kirby et renvoie son `result`.
 * Réservé au serveur : le token ne quitte jamais ce fichier.
 * Endpoint : plugin `kql-bearer` côté CMS (site/plugins/kql-bearer).
 */
export async function kirbyQuery<T = unknown>(body: KqlQueryRequest): Promise<T> {
  const { kirby } = useRuntimeConfig()

  const headers = new Headers({ 'Content-Type': 'application/json' })
  if (kirby.token) headers.set('Authorization', `Bearer ${kirby.token}`)

  const response = await fetch(new URL('api/kql', kirby.url.replace(/\/?$/, '/')), {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })

  const payload: unknown = await response.json().catch(() => null)

  if (isRecord(payload) && payload.status === 'ok') {
    return payload.result as T
  }

  // Le détail reste dans les journaux du serveur : il peut décrire le CMS.
  console.error(`[kirby] réponse ${response.status}`, isRecord(payload) ? payload.message : '')
  throw new HTTPError({ status: 502, message: 'Kirby ne répond pas comme prévu.' })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
