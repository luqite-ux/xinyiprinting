import { NextResponse, type NextRequest } from 'next/server'
import { evaluateHostSeoDecision, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { protectPreviewResponse } from '@/lib/site-content/preview-protection'
import { SESSION_COOKIE } from '@/lib/admin-session'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from '@/lib/service-status'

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

  // 1. Service expiry guard (v2, default OFF, 800ms timeout fail-open, 60s instance cache)
  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable()
    if (!available) {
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
