import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getArticles, getProducts } from '@/lib/supabase-data'
import { normalizeHost, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers()
  const reqHost = normalizeHost(h.get('x-forwarded-host') || h.get('host'))
  const canonical = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || '')
  const base = `https://${canonical || reqHost || 'xinyiprinting.vercel.app'}`

  const staticRoutes = ['', '/products', '/cases', '/factory', '/certifications', '/about', '/news', '/contact']
  const [products, articles] = await Promise.all([getProducts(), getArticles()])
  const now = new Date()

  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, lastModified: now, changeFrequency: 'weekly' as const, priority: r === '' ? 1 : 0.8 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: now, changeFrequency: 'weekly' as const, priority: 0.7 })),
    ...articles.map((a) => ({ url: `${base}/news/${a.slug}`, lastModified: a.published_at ? new Date(a.published_at) : now, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ]
}
