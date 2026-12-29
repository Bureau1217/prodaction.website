import type { H3Event } from 'nitro/h3'
import { useRuntimeConfig } from 'nitro/runtime-config'

/** Origine publique du site, sans slash final : NUXT_PUBLIC_SITE_URL, sinon celle de la requête. */
export function siteOrigin(event: H3Event): string {
  const { siteUrl } = useRuntimeConfig().public as { siteUrl?: string }
  return (siteUrl || new URL(event.req.url).origin).replace(/\/+$/, '')
}
