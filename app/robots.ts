import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { buildHostRobotsRules, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers()
  const requestHost = h.get('x-forwarded-host') || h.get('host')
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || '')
  return buildHostRobotsRules({ requestHost, canonicalHost })
}
