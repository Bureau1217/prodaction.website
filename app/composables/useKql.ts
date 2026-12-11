import type { MaybeRefOrGetter } from 'vue'
import type { KqlQueryRequest } from '#shared/types/kql'

/**
 * Requête KQL depuis le front, le type du résultat est donné à l'appel :
 *
 *   const { data } = await useKql<{ title: string; users: { email: string }[] }>({
 *     query: 'site',
 *     select: { title: true, users: { query: 'kirby.users', select: ['email'] } },
 *   })
 *
 * La requête peut être réactive (ref ou getter) : elle est relancée quand elle change.
 */
export function useKql<T>(request: MaybeRefOrGetter<KqlQueryRequest>) {
  return useAsyncData(
    () => `kql:${JSON.stringify(toValue(request))}`,
    () => $kql<T>(toValue(request)),
  )
}

/** Version impérative (event handlers, actions…), sans cache SSR. */
export function $kql<T>(request: KqlQueryRequest): Promise<T> {
  return $fetch<T>('/api/kql', { method: 'POST', body: request })
}
