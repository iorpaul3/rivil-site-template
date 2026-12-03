import type { APIRoute } from 'astro'
import { sitemapResponse, type SitemapEntry } from '@rivil-solutions/site-kit'

import { content, i18n, indexable, listPath, siteUrl } from '@/lib/rivil'
import type { Locale } from '@/site.config'

/** Sitemap din ce e publicat în ERP: prima pagină, listele tipurilor și fiecare intrare, cu perechile din celelalte limbi. */
export const GET: APIRoute = async () => {
  if (!indexable()) return new Response('Not found', { status: 404 })
  const [map, types] = await Promise.all([content.sitemap(), content.types()])
  const groups: Array<{ paths: Partial<Record<Locale, string>>; lastmod?: string }> = [
    { paths: Object.fromEntries(i18n.locales.map((l) => [l, '/'])) },
    ...types.flatMap((t) => {
      const p = listPath(t)
      return p ? [{ paths: Object.fromEntries(i18n.locales.map((l) => [l, p])) }] : []
    }),
    ...map.items.map((it) => ({
      paths: Object.fromEntries(Object.entries({ [i18n.defaultLocale]: it.path, ...it.locales }).filter(([l]) => i18n.locales.includes(l as Locale))) as Partial<Record<Locale, string>>,
      lastmod: it.updated_at,
    })),
  ]
  const abs = (p: string, l: Locale) => siteUrl() + i18n.pathIn(p, l)
  const entries: SitemapEntry[] = groups.flatMap((g) => {
    const alternates = Object.fromEntries(Object.entries(g.paths).map(([l, p]) => [l, abs(p!, l as Locale)]))
    return Object.values(alternates).map((loc) => ({ loc, lastmod: g.lastmod, alternates }))
  })
  return sitemapResponse(entries)
}
