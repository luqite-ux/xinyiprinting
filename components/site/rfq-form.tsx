'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import { InquiryCaptchaField } from '@/components/inquiry-captcha-field'
import type { DbProduct } from '@/lib/supabase-data'

export function RfqForm({
  defaultProduct = '',
  products = [],
}: {
  defaultProduct?: string
  products?: Pick<DbProduct, 'slug' | 'name' | 'category_slug'>[]
}) {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')
  const [error, setError] = useState('')
  const [captchaRefreshKey, setCaptchaRefreshKey] = useState(0)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string; refreshCaptcha?: boolean }
      if (!res.ok) {
        setStatus('error')
        setError(json.error || 'Could not submit your inquiry. Please check the verification code and try again.')
        if (json.refreshCaptcha) setCaptchaRefreshKey((k) => k + 1)
        return
      }
      form.reset()
      router.push('/thank-you')
    } catch {
      setStatus('error')
      setError('Network error while sending your request. Please try again or call us directly.')
      setCaptchaRefreshKey((k) => k + 1)
    }
  }

  const manuals = products.filter((p) => p.category_slug === 'instruction-manuals')
  const labels = products.filter((p) => p.category_slug !== 'instruction-manuals')

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <h3 className="font-display text-2xl font-bold">Request a Quote</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Fields marked * are required. We reply with a quotation after reviewing your specifications.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="rfq-name">Name *</Label>
          <Input id="rfq-name" name="name" required autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="rfq-email">Email *</Label>
          <Input id="rfq-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="rfq-company">Company *</Label>
          <Input id="rfq-company" name="company" required autoComplete="organization" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="rfq-phone">Phone</Label>
          <Input id="rfq-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="rfq-product">Product Interest *</Label>
          <select
            id="rfq-product"
            name="product"
            required
            defaultValue={defaultProduct}
            className="h-10 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 focus-visible:outline-none"
          >
            <option value="" disabled>
              Select a product
            </option>
            {manuals.length > 0 && (
              <optgroup label="Instruction Manuals & Leaflets">
                {manuals.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            )}
            {labels.length > 0 && (
              <optgroup label="Self-Adhesive Labels">
                {labels.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
            )}
            <option value="custom-other">Custom Manual / Label Project</option>
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="rfq-message">Specifications / Message *</Label>
          <Textarea
            id="rfq-message"
            name="message"
            required
            rows={5}
            placeholder="Size (up to 285 × 285 mm), material stock, colors, quantity, sheet/roll format, destination country"
          />
        </div>
        <div className="sm:col-span-2">
          <InquiryCaptchaField refreshKey={captchaRefreshKey} />
        </div>
      </div>
      <p role="alert" aria-live="polite" className="mt-4 min-h-5 text-sm text-destructive">
        {status === 'error' ? error : ''}
      </p>
      <Button
        type="submit"
        size="lg"
        disabled={status === 'sending'}
        className="mt-2 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
      >
        {status === 'sending' && <Spinner />}
        Submit Request
      </Button>
    </form>
  )
}
