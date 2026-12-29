import { defineHandler } from 'nitro/h3'
import { siteOrigin } from '../utils/site-url'

/** GET /robots.txt : tout est ouvert, avec l'adresse absolue du plan du site. */
export default defineHandler((event): Response => new Response(
  `User-agent: *\nDisallow: /api/\n\nSitemap: ${siteOrigin(event)}/sitemap.xml\n`,
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
))
