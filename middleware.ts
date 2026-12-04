import { NextResponse, type NextRequest } from 'next/server'
import { evaluateHostSeoDecision, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { protectPreviewResponse } from '@/lib/site-content/preview-protection'
import { SESSION_COOKIE } from '@/lib/admin-session'

const TENANT_ID = process.env.NEXT_PUBLIC_TENANT_ID || process.env.TENANT_ID || 'fbd48e75-7d91-4ea9-94b0-f832c0509a65'
const GUARD_EXEMPT_PREFIXES = ['/admin', '/api', '/_next', '/service-expired', '/favicon.ico', '/icon', '/apple-icon', '/robots.txt', '/sitemap.xml']

let cachedGuard: { expiresAt: number; blocked: boolean } | null = null

async function isServiceExpired(): Promise<boolean> {
  const now = Date.now()
  if (cachedGuard && cachedGuard.expiresAt > now) return cachedGuard.blocked
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !serviceKey) return false
  try {
    const res = await fetch(
      `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/tenant_service_terms?tenant_id=eq.${encodeURIComponent(TENANT_ID)}&select=enforcement_enabled,expires_on&limit=1`,
      { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` }, signal: AbortSignal.timeout(2500) },
    )
    if (!res.ok) return false
    const rows = (await res.json()) as Array<{ enforcement_enabled?: boolean; expires_on?: string | null }>
    const row = rows?.[0]
    let blocked = false
    if (row?.enforcement_enabled === true && row?.expires_on) {
      const exp = Date.parse(row.expires_on)
      if (Number.isFinite(exp) && exp < now) blocked = true
    }
    cachedGuard = { expiresAt: now + 30_000, blocked }
    return blocked
  } catch {
    return false // fail-open
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const requestHost = request.headers.get('x-forwarded-host') || request.headers.get('host')
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || '')

  // 0. Protect /admin/* proxy routes (except /admin/login and /admin/logout)
  const isAdminPublic = pathname === '/admin/login' || pathname.startsWith('/admin/login/') || pathname === '/admin/logout'
  if (pathname === '/admin' || (pathname.startsWith('/admin/') && !isAdminPublic)) {
    if (!request.cookies.get(SESSION_COOKIE)?.value) {
      const url = request.nextUrl.clone()
      url.pathname = '/admin/login'
      url.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(url)
    }
  }

  // 1. Service expiry guard (default OFF, fail-open, exempt /admin /api /service-expired)
  const isExempt = GUARD_EXEMPT_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  if (!isExempt) {
    const expired = await isServiceExpired()
    if (expired) {
      const url = request.nextUrl.clone()
      url.pathname = '/service-expired'
      return NextResponse.rewrite(url, { status: 503 })
    }
  }

  // 2. *.vercel.app noindex / canonical 308 guard
  const decision = evaluateHostSeoDecision({
    requestHost,
    canonicalHost,
    pathname,
    method: request.method,
  })

  if (decision.action === 'redirect_permanent' && decision.targetHost) {
    const target = new URL(request.url)
    target.protocol = 'https:'
    target.host = decision.targetHost
    const res = NextResponse.redirect(target, decision.statusCode || 308)
    for (const [k, v] of Object.entries(decision.headers)) res.headers.set(k, v)
    return res
  }

  const res = NextResponse.next()
  for (const [k, v] of Object.entries(decision.headers)) res.headers.set(k, v)
  protectPreviewResponse(res.headers, request.cookies.has('__Host-hq-site-preview'))
  return res
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}
