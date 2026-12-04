import type { APIRoute } from 'astro'
import { siteProxy } from '@rivil-solutions/site-kit'

import { client, siteUrl } from '@/lib/rivil'

/**
 * Browser forms (contact, booking, applications, tickets...) reach the ERP through here, so the site key stays on the server.
 * Only the modules' public routes pass (`MODULE_ROUTES` from the kit); the key's scopes in the ERP decide the rest.
 */
// Astro sees the request as coming to localhost (it does not trust the Host header), so the public address is passed explicitly
const proxy = siteProxy({ client, origins: [siteUrl()] })

export const ALL: APIRoute = ({ request, params, clientAddress }) => proxy({ request, path: params.path, clientAddress })
