import { defineHandler, getRouterParam, HTTPError } from 'nitro/h3'
import type { KirbyPage } from '#shared/types/kirby-page'
import { isKirbyPageId } from '#shared/utils/kirby-slugs'
import { kirbyQuery } from '../../../utils/kirby'
import { kirbyPageQuery } from '../../../utils/kirby-queries'

/** GET /api/kirby/page/:id : une page publiée. `page` vaut `null` si elle n'existe pas. */
export default defineHandler(async (event): Promise<{ page: KirbyPage | null }> => {
  const id = getRouterParam(event, 'id') ?? ''
  if (!isKirbyPageId(id)) throw new HTTPError({ status: 400, message: 'Identifiant de page invalide.' })

  return { page: await kirbyQuery<KirbyPage | null>(kirbyPageQuery(id)) }
})
