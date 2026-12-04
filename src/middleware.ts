import { defineMiddleware } from 'astro:middleware'
import { ANALYTICS_ORIGIN, CONSENT_ORIGIN, matchRedirect, reportPageview, visitorIp } from '@rivil-solutions/site-kit'

import { analyticsServerKey, content, i18n, indexable, siteUrl, visitor } from '@/lib/rivil'

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': `default-src 'self'; script-src 'self' 'unsafe-inline' ${CONSENT_ORIGIN} ${ANALYTICS_ORIGIN}; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: http:; media-src 'self' https:; font-src 'self' data:; connect-src 'self' ${CONSENT_ORIGIN} ${ANALYTICS_ORIGIN}; frame-src https:; frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'`,
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=15552000',
}

/**
 * Pe fiecare cerere: redirecturile din ERP, limba din prefix (`/en/...` se servește de aceleași pagini), adresa vizitatorului,
 * afișarea numărată din server (pentru cine n-a acceptat statisticile), linkurile interne cu prefixul limbii și anteturile de securitate.
 */
export const onRequest = defineMiddleware(async (ctx, next) => {
  const { pathname, search } = ctx.url
  const l = i18n.langOf(pathname)
  const inner = i18n.toDefault(pathname)

  const hit = matchRedirect(await content.redirects().catch(() => new Map()), ctx.request.method, inner)
  if (hit) return ctx.redirect(/^https?:/.test(hit.to) ? hit.to : i18n.pathIn(hit.to, l), hit.status === 302 ? 302 : 301)

  const ip = visitorIp(ctx.request, () => ctx.clientAddress)
  let res = await visitor.run(ip, () => i18n.run(l, () => next(inner !== pathname ? inner + search : undefined)))
  void reportPageview(ctx.request, { key: analyticsServerKey(), siteUrl: siteUrl(), ip, status: res.status })

  const headers = new Headers(res.headers)
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v)
  if (!indexable()) headers.set('X-Robots-Tag', 'noindex, nofollow')
  if (l !== i18n.defaultLocale && headers.get('content-type')?.startsWith('text/html')) {
    res = new Response(i18n.localizeLinks(await res.text(), l), { status: res.status, statusText: res.statusText, headers })
    return res
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
})
