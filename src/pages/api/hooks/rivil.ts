import type { APIRoute } from 'astro'
import { rivilWebhookHandler } from '@rivil-solutions/site-kit'

import { client, webhookSecret } from '@/lib/rivil'

/**
 * The webhook from the site's page in the ERP (`content.*` events), at `<site>/api/hooks/rivil`.
 * On publish the cache is refetched; until then visitors see the previous version, not an empty page.
 */
const handle = rivilWebhookHandler(webhookSecret, (e) => {
  if (e.type.startsWith('content.')) client.purge()
})

export const POST: APIRoute = ({ request }) => handle(request)
