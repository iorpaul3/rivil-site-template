import type { APIRoute } from 'astro'
import { robotsTxt } from '@rivil-solutions/site-kit'

import { indexable, siteUrl } from '@/lib/rivil'

export const GET: APIRoute = () => new Response(robotsTxt({ site: siteUrl(), index: indexable() }), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
