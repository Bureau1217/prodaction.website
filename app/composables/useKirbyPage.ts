import type { MaybeRefOrGetter } from 'vue'
import type { KirbyPage } from '#shared/types/kirby-page'
import { isKirbyPageId } from '#shared/utils/kirby-slugs'

/**
 * Page Kirby et ses blocks ; `data` vaut `null` si la page n'existe pas
 * ou si l'id est invalide (aucune requête n'est alors envoyée).
 * Champs demandés à Kirby : `server/utils/kirby-queries.ts`.
 */
export function useKirbyPage(id: MaybeRefOrGetter<string>) {
  return useAsyncData<KirbyPage | null>(
    () => `kirby-page:${toValue(id)}`,
    async () => {
      const pageId = toValue(id)
      if (!isKirbyPageId(pageId)) return null
      const { page } = await $fetch<{ page: KirbyPage | null }>(`/api/kirby/page/${pageId}`)
      return page
    },
    { transform: kirbyTexts },
  )
}
