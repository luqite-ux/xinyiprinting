import { Clock, Globe, Mail, MapPin, Phone, Printer } from 'lucide-react'
import { COMPANY, IMG } from '@/lib/data'
import { RfqForm } from '@/components/site/rfq-form'
import { SectionHeading } from '@/components/site/section-heading'
import type { DbProduct, TenantSettings } from '@/lib/supabase-data'

export function RfqSection({
  id,
  defaultProduct,
  withHeading = true,
  products = [],
  settings,
}: {
  id?: string
  defaultProduct?: string
  withHeading?: boolean
  products?: Pick<DbProduct, 'slug' | 'name' | 'category_slug'>[]
  settings?: TenantSettings
}) {
  const address = settings?.address || COMPANY.address
  const phone = settings?.phone || COMPANY.phone
  const phoneHref = settings?.phoneHref || COMPANY.phoneHref
  const email = settings?.email || ''

  return (
    <section id={id} className="bg-muted py-16 lg:py-24">
      <div className="container-x">
        {withHeading && (
          <SectionHeading
            eyebrow="Inquiry & Contact"
            title="Tell us what you need printed"
            description="Send your specifications and we will reply with a quotation and a sample plan."
          />
        )}
        <div className={withHeading ? 'mt-10 grid gap-8 lg:grid-cols-2' : 'grid gap-8 lg:grid-cols-2'}>
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-bold">{settings?.legalName || COMPANY.legalName}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                A source factory founded on July 5, 2006, producing custom instruction manuals, leaflets and
                self-adhesive labels from a 3,600 m² plant in Hefei, Anhui. We print, die-cut, fold and pack under one roof.
              </p>
            </div>

            <img
              src={IMG.entrance}
              alt="Factory entrance with Hefei Xinyi Printing Co., Ltd. signage"
              loading="lazy"
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />

            <div>
              <h4 className="flex items-center gap-2 font-display text-lg font-bold">
                <Printer className="size-5 text-primary" aria-hidden="true" /> OEM / ODM capabilities
              </h4>
              <ul className="mt-3 grid grid-cols-3 gap-3 text-center">
                {[
                  ['1.2M', 'Manuals / month'],
                  ['5M', 'Label sets / month'],
                  ['15 days', 'Standard lead time'],
                ].map(([v, l]) => (
                  <li key={l} className="rounded-lg bg-secondary px-2 py-3">
                    <p className="font-display text-xl font-bold text-primary">{v}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{l}</p>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">Plant address</strong>
                  <span className="text-muted-foreground">{address}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">Phone</strong>
                  <a href={phoneHref} className="text-muted-foreground hover:text-primary">
                    {phone}
                  </a>
                </span>
              </li>
              {email && (
                <li className="flex gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    <strong className="block text-foreground">Email</strong>
                    <a href={`mailto:${email}`} className="text-muted-foreground hover:text-primary">
                      {email}
                    </a>
                  </span>
                </li>
              )}
              <li className="flex gap-3">
                <Globe className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">Export markets</strong>
                  <span className="text-muted-foreground">{COMPANY.markets.join(' · ')}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">What to include</strong>
                  <span className="text-muted-foreground">Size, material, colors, quantity, destination and target date.</span>
                </span>
              </li>
            </ul>
          </div>

          <RfqForm defaultProduct={defaultProduct} products={products} />
        </div>
      </div>
    </section>
  )
}
