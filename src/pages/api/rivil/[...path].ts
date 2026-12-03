import type { APIRoute } from 'astro'
import { siteProxy } from '@rivil-solutions/site-kit'

import { client, siteUrl } from '@/lib/rivil'

/**
 * Formularele din browser (contact, programări, aplicări, bilete...) ajung în ERP prin această rută, ca cheia de site să rămână pe server.
 * Trec doar rutele publice ale modulelor (`MODULE_ROUTES` din kit); ce poate cheia hotărăsc drepturile ei din ERP.
 */
// Astro vede cererea ca venind pe localhost (nu are încredere în antetul Host), deci adresa publică a site-ului se spune explicit
const proxy = siteProxy({ client, origins: [siteUrl()] })

export const ALL: APIRoute = ({ request, params, clientAddress }) => proxy({ request, path: params.path, clientAddress })
