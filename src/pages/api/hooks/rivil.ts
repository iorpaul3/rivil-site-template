import type { APIRoute } from 'astro'
import { rivilWebhookHandler } from '@rivil-solutions/site-kit'

import { client, webhookSecret } from '@/lib/rivil'

/**
 * Webhook-ul din fișa site-ului în ERP (evenimentele `content.*`), cu adresa `<site>/api/hooks/rivil`.
 * La o publicare se cere din nou tot ce e în memorie; până vine răspunsul, vizitatorii văd varianta veche, nu o pagină goală.
 */
const handle = rivilWebhookHandler(webhookSecret, (e) => {
  if (e.type.startsWith('content.')) client.purge()
})

export const POST: APIRoute = ({ request }) => handle(request)
