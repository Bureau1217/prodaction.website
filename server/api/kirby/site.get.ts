import { defineHandler } from 'nitro/h3'
import type { KirbySite } from '#shared/types/kirby-page'
import { kirbyQuery } from '../../utils/kirby'
import { kirbySiteQuery } from '../../utils/kirby-queries'

/** GET /api/kirby/site : menu et réglages communs. */
export default defineHandler((): Promise<KirbySite> => kirbyQuery<KirbySite>(kirbySiteQuery))
