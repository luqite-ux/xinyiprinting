import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CaseIcon } from '@/components/site/case-icon'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CASES } from '@/lib/data'
import type { DbProduct } from '@/lib/supabase-data'

export function IndustryCases({ products }: { products: DbProduct[] }) {
  const bySlug = new Map(products.map((p) => [p.slug, p]))

  return (
    <section id="home-industry-cases" className="py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Applications"
          title="Manuals and labels paired on export production lines"
          description="Five sectors where we print the instruction manual and the product label together."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {CASES.map((c, i) => {
            const m = bySlug.get(c.manual) || products[0]
            const l = bySlug.get(c.label) || products[2] || products[0]
            if (!m || !l) return null
            return (
              <Reveal key={c.slug} delay={i * 70} className={i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <Link
                  href="/cases"
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl motion-reduce:hover:translate-y-0"
                >
                  <div className="grid grid-cols-2">
                    {[m, l].map((p) => (
                      <div key={p.slug} className="relative aspect-[4/3] overflow-hidden bg-secondary">
                        <img
                          src={p.image_url}
                          alt={p.name}
                          loading="lazy"
                          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                      <CaseIcon name={c.icon} className="size-4" /> {c.sector}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug">{c.headline}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {m.name} + {l.name}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary">
                      See requirements <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
