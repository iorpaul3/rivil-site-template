import { AsyncLocalStorage } from 'node:async_hooks'

import { createContentApi, createI18n, createModulesApi, createSiteClient, type ContentType, type Entry, type MenuItem } from '@rivil-solutions/site-kit'

import { site, type Locale } from '@/site.config'

/** Doar pe server: cheia de site nu ajunge niciodată în browser. */
const env = (k: string): string => String(process.env[k] ?? import.meta.env[k] ?? '')

export const i18n = createI18n<Locale>({ locales: site.locales, segments: site.segments })
export const { t, lp, lang } = i18n

/** Adresa vizitatorului cererii curente (o pune middleware-ul): limitele din ERP se aplică pe el, nu pe tot site-ul. */
export const visitor = new AsyncLocalStorage<string>()

export const client = createSiteClient({ url: env('ERP_URL'), key: env('ERP_SITE_KEY'), visitorIp: () => visitor.getStore() })
export const content = createContentApi(client)
/** Programări, cariere, recenzii, evenimente: citirile pentru paginile randate pe server. */
export const modules = createModulesApi(client)

export const siteUrl = () => (env('PUBLIC_SITE_URL') || 'http://localhost:4321').replace(/\/+$/, '')
export const indexable = () => env('SITE_INDEX') === 'true'
export const consentKey = () => env('PUBLIC_CONSENT_KEY')
export const analyticsKey = () => env('PUBLIC_ANALYTICS_KEY')
/** Cheia de server din Rivil Analytics (`an_live_...`): numără afișările celor care n-au acceptat statisticile. Secretă. */
export const analyticsServerKey = () => env('ANALYTICS_SERVER_KEY')
export const webhookSecret = () => env('ERP_WEBHOOK_SECRET')

export type Chrome = { name: string; settings: Record<string, Record<string, unknown>>; header: MenuItem[]; footer: MenuItem[] }

/** Ce are nevoie orice pagină: setările site-ului și meniurile, în limba curentă. Fără ERP, pagina merge mai departe goală. */
export async function chrome(): Promise<Chrome> {
  const l = lang()
  const [settings, menus] = await Promise.all([content.settings(l).catch(() => ({})), content.menus(l).catch(() => ({}) as Record<string, MenuItem[]>)])
  const named = Object.values(settings).find((s) => typeof s?.name === 'string' && s.name)
  return { name: (named?.name as string) ?? site.name, settings, header: menus[site.menus.header] ?? [], footer: menus[site.menus.footer] ?? [] }
}

/** Prefixul listei unui tip: `/blog/{slug}` dă `/blog`; `null` pentru tipurile fără prefix (`/{slug}`). */
export const listPath = (t: ContentType): string | null => {
  const before = t.url_pattern?.split('{slug}')[0].replace(/\/+$/, '') ?? ''
  return before && !t.singleton ? before : null
}

/** Adresa unei intrări în limba curentă. */
export const entryHref = (t: ContentType, e: Pick<Entry, 'slug'>) => lp(t.url_pattern!.replace('{slug}', e.slug))
