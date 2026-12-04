import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'
import { createClient } from '@supabase/supabase-js'
import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, TENANT_COOKIE } from '@/lib/admin-session'

const SESSION_DAYS = 7

function loginError(request: NextRequest, message: string) {
  const target = new URL('/admin/login', request.url)
  target.searchParams.set('error', message)
  return NextResponse.redirect(target, 303)
}

export async function POST(request: NextRequest) {
  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return loginError(request, 'Invalid login request.')
  }

  const email = String(formData.get('email') || '').toLowerCase().trim()
  const password = String(formData.get('password') || '')
  if (!email || !password) {
    return loginError(request, 'Please enter both email and password.')
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  const tenantId = (process.env.NEXT_PUBLIC_TENANT_ID || process.env.TENANT_ID || '').trim()
  if (!supabaseUrl || !serviceKey || !tenantId) {
    return loginError(request, 'Authentication service is not configured.')
  }

  const db = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })

  const { data: user, error: lookupError } = await db
    .from('admin_users')
    .select('id, email, password_hash, role, is_active, tenant_id')
    .eq('email', email)
    .eq('tenant_id', tenantId)
    .maybeSingle()

  if (lookupError || !user) {
    return loginError(request, 'Invalid email or password.')
  }
  if (!user.is_active) {
    return loginError(request, 'Account is disabled.')
  }

  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) {
    return loginError(request, 'Invalid email or password.')
  }

  const token = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)
  const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || ''
  const userAgent = request.headers.get('user-agent') || ''

  const { error: insertErr } = await db.from('admin_user_sessions').insert({
    admin_user_id: user.id,
    token,
    expires_at: expiresAt.toISOString(),
    ip,
    user_agent: userAgent,
  })
  if (insertErr) {
    return loginError(request, 'Failed to establish session.')
  }

  const response = NextResponse.redirect(new URL('/admin', request.url), 303)
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
  response.cookies.set(TENANT_COOKIE, tenantId, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  })
  return response
}
