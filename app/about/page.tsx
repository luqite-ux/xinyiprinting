import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Globe, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LightboxGallery } from '@/components/site/lightbox-gallery'
import { PageHero } from '@/components/site/page-hero'
import { ABOUT_GALLERY, COMPANY } from '@/lib/data'
import { getTenantSettings } from '@/lib/supabase-data'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us',
  description: 'Founded July 5, 2006, Hefei Xinyi Printing Co., Ltd. is a 3,600 m² source factory for instruction manuals and self-adhesive labels.',
}

export default async function AboutPage() {
  const settings = await getTenantSettings()
  const gallery = ABOUT_GALLERY.map((g) => ({ src: g.src, alt: g.title, caption: `${g.title} — ${g.caption}` }))

  return (
    <>
      <PageHero
        title="About Hefei Xinyi Printing"
        description="Founded on July 5, 2006 in Hefei, Anhui — a direct source factory for custom instruction manuals, leaflets and self-adhesive labels."
        crumbs={[{ label: 'About' }]}
      />
      <section className="py-12 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">Source manufacturing built for export supply chains</h2>
            <p className="leading-relaxed text-muted-foreground">
              {settings.legalName} operates a 3,600 m² facility with six standardized workshops and four automated production lines. We specialize in two core product groups: instruction manuals &amp; package inserts (monthly capacity 1.2 million copies) and self-adhesive labels (monthly capacity 5 million sets).
            </p>
            <p className="leading-relaxed text-muted-foreground">
              Our printing supports manufacturers in food, pharmaceuticals, cosmetics, home appliances and automotive sectors. With OEM/ODM customization from physical sample approval to bulk delivery in 15 days for regular orders, our products ship across Europe, North America and Southeast Asia with export compliance documentation including test reports and certificates of origin.
            </p>
            <div className="grid gap-4 pt-4 sm:grid-cols-3">
              {[
                ['2006', 'Founded in Hefei'],
                ['3,600 m²', '6 Workshops · 4 Lines'],
                ['80%', 'Automated Production'],
              ].map(([v, l]) => (
                <div key={l} className="rounded-xl border border-border bg-muted/60 p-4">
                  <p className="font-display text-2xl font-extrabold text-primary">{v}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
            <h3 className="font-display text-xl font-bold">Company Details</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">Registered Plant Address</strong>
                  <span className="text-muted-foreground">{settings.address}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">Direct Phone</strong>
                  <a href={settings.phoneHref} className="text-muted-foreground hover:text-primary">{settings.phone}</a>
                </span>
              </li>
              <li className="flex gap-3">
                <Globe className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                <span>
                  <strong className="block text-foreground">Export Markets</strong>
                  <span className="text-muted-foreground">{COMPANY.markets.join(' · ')}</span>
                </span>
              </li>
            </ul>
            <Button asChild className="mt-4 w-full bg-primary text-primary-foreground hover:bg-primary-hover">
              <Link href="/contact">
                Contact Our Team <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted py-12 lg:py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-bold">Plant Entrance &amp; Prepress Office</h2>
          <LightboxGallery items={gallery} className="mt-6" />
        </div>
      </section>
    </>
  )
}
