import 'server-only'
import { cache } from 'react'
import { cookies, draftMode } from 'next/headers'
import { loadSiteSnapshot, type AdapterConfig, type SiteSnapshot } from './transport'

export const PREVIEW_COOKIE = '__Host-hq-site-preview'

export function adapterConfig(): AdapterConfig | null {
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL?.trim() || 'https://admin.globle-trade.com'
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  const domain = process.env.SITE_CONTENT_DOMAIN?.trim()
  const integrationKey = process.env.SITE_CONTENT_INTEGRATION_KEY?.trim()
  if (!tenantId || !domain || !integrationKey) return null
  return { adminUrl, tenantId, domain, integrationKey }
}

export async function isPreviewSessionActive(): Promise<boolean> {
  try {
    const dm = await draftMode()
    if (!dm.isEnabled) return false
    const cookieStore = await cookies()
    return Boolean(cookieStore.get(PREVIEW_COOKIE)?.value)
  } catch {
    return false
  }
}

export const getSiteContent = cache(async (locale: string): Promise<SiteSnapshot | null> => {
  const config = adapterConfig()
  if (!config) return null
  let session: string | null = null
  try {
    const dm = await draftMode()
    if (dm.isEnabled) {
      session = (await cookies()).get(PREVIEW_COOKIE)?.value ?? null
    }
  } catch {
    session = null
  }
  try {
    return await loadSiteSnapshot(config, locale, session)
  } catch (err) {
    if (session) throw err
    return null
  }
})

export function getPageModule(snapshot: SiteSnapshot | null, pagePath: string, moduleKey: string) {
  if (!snapshot) return null
  const page = snapshot.pages.find((p) => p.path === pagePath)
  if (!page) return null
  return page.modules.find((m) => m.key === moduleKey) ?? null
}

export async function siteContentMetadata(path: string, locale: string) {
  const snapshot = await getSiteContent(locale)
  const page = snapshot?.pages.find((p) => p.path === path)
  const seo = page?.modules.find((m) => m.type === 'seo')?.values
  const preview = await isPreviewSessionActive()
  return {
    ...(typeof seo?.title === 'string' && seo.title ? { title: seo.title } : {}),
    ...(typeof seo?.description === 'string' && seo.description ? { description: seo.description } : {}),
    ...(preview ? { robots: { index: false, follow: false } } : {}),
  }
}
