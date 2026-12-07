import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CaseIcon } from '@/components/site/case-icon'
import { PageHero } from '@/components/site/page-hero'
import { Reveal } from '@/components/site/reveal'
import { CASES } from '@/lib/data'
import { getProducts } from '@/lib/supabase-data'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/cases' },
  title: 'Application Cases',
  description: 'How Hefei Xinyi Printing pairs instruction manuals and self-adhesive labels across five export industries.',
}

export default async function CasesPage() {
  const products = await getProducts()
  const bySlug = new Map(products.map((p) => [p.slug, p]))

  return (
    <>
      <PageHero
        title="Application Cases"
        description="Matched instruction manuals, package inserts and self-adhesive labels across five core export industries."
        crumbs={[{ label: 'Cases' }]}
      />
      <section className="py-12 lg:py-16">
        <div className="container-x space-y-10">
          {CASES.map((c, idx) => {
            const m = bySlug.get(c.manual) || products[0]
            const l = bySlug.get(c.label) || products[2] || products[0]
            return (
              <Reveal key={c.slug} delay={idx * 60}>
                <article className="grid gap-8 overflow-hidden rounded-2xl border border-border bg-card p-6 lg:grid-cols-12 lg:p-8">
                  <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                    {[m, l].filter(Boolean).map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-secondary"
                      >
                        <img
                          src={p.image_url}
                          alt={p.name}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-2.5 text-xs font-medium text-white">
                          {p.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="flex flex-col lg:col-span-7">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      <CaseIcon name={c.icon} className="size-4" /> {c.sector}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-foreground">{c.headline}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.summary}</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      {c.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {m && (
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/products/${m.slug}`}>View {m.name}</Link>
                        </Button>
                      )}
                      {l && (
                        <Button asChild variant="outline" size="sm">
                          <Link href={`/products/${l.slug}`}>View {l.name}</Link>
                        </Button>
                      )}
                      <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary-hover">
                        <Link href="/contact">
                          Request Samples <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
