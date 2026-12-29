import { defineHandler } from 'nitro/h3'
import { KIRBY_HOME_SLUG } from '#shared/utils/kirby-slugs'
import { kirbyQuery } from '../utils/kirby'
import { siteOrigin } from '../utils/site-url'

interface SitemapPage {
  uri: string
  modified: string
  entries: { uri: string, modified: string }[]
}

/** GET /sitemap.xml : pages et fiches publiées dans Kirby. L'intranet et la page d'erreur n'y sont pas. */
export default defineHandler(async (event): Promise<Response> => {
  const modified = 'page.modified("c", "date")'
  const pages = await kirbyQuery<SitemapPage[]>({
    query: 'site.children.listed',
    select: {
      uri: true,
      modified,
      entries: { query: 'page.children.listed', select: { uri: true, modified } },
    },
  })

  const origin = siteOrigin(event)
  const urls = pages
    .flatMap(page => [page, ...page.entries])
    .map(({ uri, modified }) => `  <url><loc>${origin}/${uri === KIRBY_HOME_SLUG ? '' : uri}</loc><lastmod>${modified}</lastmod></url>`)

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
})
