import { createClient } from '@supabase/supabase-js'
import {
  createSupabaseCaptchaContextFromEnv,
  verifyCaptchaSubmission,
} from '@/lib/inquiry-captcha'
import { TENANT_ID } from '@/lib/supabase-data'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try {
    body = (await request.json()) as Record<string, unknown>
  } catch {
    return Response.json({ error: 'Invalid request payload.' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const company = String(body.company ?? '').trim()
  const phone = String(body.phone ?? '').trim()
  const product = String(body.product ?? '').trim()
  const message = String(body.message ?? '').trim()
  const captchaScope = String(body.captchaScope ?? '').trim()
  const captchaToken = String(body.captchaToken ?? '').trim()
  const captchaAnswer = String(body.captchaAnswer ?? '').trim()

  if (!name || !email || !message) {
    return Response.json({ error: 'Please complete all required fields.' }, { status: 400 })
  }

  const secret = process.env.CAPTCHA_SECRET?.trim()
  if (!secret) {
    return Response.json({ error: 'Verification service is not configured.' }, { status: 503 })
  }

  // 1. Atomic server-side CAPTCHA verification BEFORE any DB write or notification
  let captchaContext
  try {
    captchaContext = createSupabaseCaptchaContextFromEnv(process.env, fetch)
  } catch {
    return Response.json({ error: 'Verification service temporarily unavailable.' }, { status: 503 })
  }

  const verification = await verifyCaptchaSubmission({
    secret,
    scope: captchaScope,
    token: captchaToken,
    answer: captchaAnswer,
    ...captchaContext,
  })

  if (!verification.ok) {
    return Response.json(
      { error: 'Verification code is invalid or expired. Please refresh and try again.', refreshCaptcha: true },
      { status: 400 },
    )
  }

  // 2. Write inquiry to shared Supabase (scoped to this tenant_id)
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!supabaseUrl || !serviceKey) {
    return Response.json({ error: 'Inquiry service is not configured.' }, { status: 503 })
  }

  const db = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } })
  const fullMessage = product ? `[Product Interest: ${product}]\n${message}` : message

  const { data: inquiry, error } = await db
    .from('inquiries')
    .insert({
      tenant_id: TENANT_ID,
      name,
      email,
      phone,
      company,
      message: fullMessage,
      status: 'unread',
    })
    .select('id')
    .single()

  if (error || !inquiry?.id) {
    return Response.json({ error: 'Could not save your inquiry. Please try again.' }, { status: 500 })
  }

  // 3. Fire admin notification if secret configured (never on failed CAPTCHA)
  const adminUrl = (process.env.ADMIN_ORIGIN || 'https://admin.globle-trade.com').replace(/\/+$/, '')
  const notifySecret = process.env.INQUIRY_NOTIFY_SECRET?.trim()
  if (notifySecret) {
    await fetch(`${adminUrl}/api/inquiries/notify`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-inquiry-notify-secret': notifySecret,
      },
      body: JSON.stringify({ tenantId: TENANT_ID, inquiryId: inquiry.id }),
      signal: AbortSignal.timeout(8000),
    }).catch(() => null)
  }

  return Response.json({ ok: true, id: inquiry.id })
}
