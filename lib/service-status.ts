export const SERVICE_GUARD_VERSION = '2'

const EXCLUDED_PREFIXES = ['/admin', '/admin/login', '/admin/logout', '/api', '/_next', '/service-expired', '/favicon.ico', '/icon', '/apple-icon', '/robots.txt', '/sitemap.xml']
const STATIC_ASSET_RE = /\.[a-z0-9]{1,8}$/i

let cachedStatus: { expiresAt: number; available: boolean } | null = null

export function isServiceGuardExcludedPath(pathname: string): boolean {
  if (EXCLUDED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return true
  }
  return STATIC_ASSET_RE.test(pathname)
}

export async function isWebsiteServiceAvailable(): Promise<boolean> {
  const now = Date.now()
  if (cachedStatus && cachedStatus.expiresAt > now) {
    return cachedStatus.available
  }
  const tenantId = (process.env.NEXT_PUBLIC_TENANT_ID || process.env.TENANT_ID || '').trim()
  const adminOrigin = (process.env.NEXT_PUBLIC_ADMIN_URL || 'https://admin.globle-trade.com').trim().replace(/\/+$/, '')
  if (!tenantId) return true
  try {
    const res = await fetch(`${adminOrigin}/api/public/service-status/${encodeURIComponent(tenantId)}`, {
      signal: AbortSignal.timeout(800),
      cache: 'no-store',
    })
    if (!res.ok) return true
    const data = (await res.json()) as { version?: number; available?: boolean; status?: string }
    if (data.version !== 1) return true
    const available = !(data.available === false && data.status === 'expired')
    cachedStatus = { expiresAt: now + 60_000, available }
    return available
  } catch {
    return true
  }
}
