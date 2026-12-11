import type { KqlQueryRequest } from '#shared/types/kql'

/**
 * Requête KQL depuis le front, le type du résultat est donné à l'appel :
 *
 *   const { data } = await useKql<{ title: string; users: { email: string }[] }>({
 *     query: 'site',
 *     select: { title: true, users: { query: 'kirby.users', select: ['email'] } },
 *   })
 */
export function useKql<T>(request: KqlQueryRequest) {
  return useAsyncData(`kql:${JSON.stringify(request)}`, () => $kql<T>(request))
}

/** Version impérative (event handlers, actions…), sans cache SSR. */
export function $kql<T>(request: KqlQueryRequest): Promise<T> {
  return $fetch<T>('/api/kql', { method: 'POST', body: request })
}
