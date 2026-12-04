import { AsyncLocalStorage } from 'node:async_hooks'

import { createContentApi, createI18n, createModulesApi, createSiteClient, type ContentType, type Entry, type MenuItem } from '@rivil-solutions/site-kit'

import { site, type Locale } from '@/site.config'

/** Server only: the keys never reach the browser. */
const env = (k: string): string => String(process.env[k] ?? import.meta.env[k] ?? '')

export const i18n = createI18n<Locale>({ locales: site.locales, segments: site.segments })
export const { t, lp, lang } = i18n

/** The current visitor's IP, set by the middleware, so ERP rate limits apply per visitor, not to the whole site. */
export const visitor = new AsyncLocalStorage<string>()

export const client = createSiteClient({ url: env('ERP_URL'), key: env('ERP_SITE_KEY'), visitorIp: () => visitor.getStore() })
export const content = createContentApi(client)
export const modules = createModulesApi(client)

export const siteUrl = () => (env('PUBLIC_SITE_URL') || 'http://localhost:4321').replace(/\/+$/, '')
export const indexable = () => env('SITE_INDEX') === 'true'
export const consentKey = () => env('PUBLIC_CONSENT_KEY')
export const analyticsKey = () => env('PUBLIC_ANALYTICS_KEY')
export const analyticsServerKey = () => env('ANALYTICS_SERVER_KEY')
export const webhookSecret = () => env('ERP_WEBHOOK_SECRET')

export type Chrome = { name: string; settings: Record<string, Record<string, unknown>>; header: MenuItem[]; footer: MenuItem[] }

/** Site settings and menus in the current language. If the ERP is unreachable, the page still renders, empty. */
export async function chrome(): Promise<Chrome> {
  const l = lang()
  const [settings, menus] = await Promise.all([content.settings(l).catch(() => ({})), content.menus(l).catch(() => ({}) as Record<string, MenuItem[]>)])
  const named = Object.values(settings).find((s) => typeof s?.name === 'string' && s.name)
  return { name: (named?.name as string) ?? site.name, settings, header: menus[site.menus.header] ?? [], footer: menus[site.menus.footer] ?? [] }
}

/** `/blog/{slug}` gives `/blog`; `null` for types without a prefix (`/{slug}`). */
export const listPath = (t: ContentType): string | null => {
  const before = t.url_pattern?.split('{slug}')[0].replace(/\/+$/, '') ?? ''
  return before && !t.singleton ? before : null
}

export const entryHref = (t: ContentType, e: Pick<Entry, 'slug'>) => lp(t.url_pattern!.replace('{slug}', e.slug))
