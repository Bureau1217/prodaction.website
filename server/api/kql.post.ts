import { defineHandler, HTTPError, readBody } from 'nitro/h3'
import { useRuntimeConfig } from 'nitro/runtime-config'
import type { KqlQueryRequest } from '#shared/types/kql'

/**
 * POST /api/kql
 * Body : { query, select?, pagination? }  →  renvoie `result` de la réponse Kirby.
 * Les identifiants Kirby restent côté serveur.
 */
export default defineHandler(async (event): Promise<unknown> => {
  const body: unknown = await readBody(event)

  if (!isKqlQueryRequest(body)) {
    throw new HTTPError({ status: 400, message: 'Body KQL invalide : `query` (string) est requis.' })
  }

  const { kirby } = useRuntimeConfig()

  const headers = new Headers({ 'Content-Type': 'application/json' })
  if (kirby.token) {
    headers.set('Authorization', `Bearer ${kirby.token}`)
  } else if (kirby.user && kirby.password) {
    headers.set('Authorization', `Basic ${btoa(`${kirby.user}:${kirby.password}`)}`)
  }

  const language = event.req.headers.get('x-language')
  if (language) headers.set('X-Language', language)

  const response = await fetch(new URL('api/query', kirby.url.replace(/\/?$/, '/')), {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  })

  const payload: unknown = await response.json().catch(() => null)

  if (isRecord(payload) && payload.status === 'ok') {
    return payload.result
  }

  throw new HTTPError({
    status: response.ok ? 502 : response.status,
    message: isRecord(payload) && typeof payload.message === 'string'
      ? `KQL : ${payload.message}`
      : `KQL : réponse inattendue de Kirby (${response.status}).`,
  })
})

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isKqlQueryRequest(value: unknown): value is KqlQueryRequest {
  return isRecord(value) && typeof value.query === 'string'
}
