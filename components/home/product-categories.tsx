'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/site/product-card'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/site/reveal'
import type { DbCategory, DbProduct } from '@/lib/supabase-data'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

export function ProductCategories({
  products,
  categories,
  introValues,
  introStyles,
}: {
  products: DbProduct[]
  categories: DbCategory[]
  introValues?: Record<string, unknown>
  introStyles?: Record<string, unknown>
}) {
  const [tab, setTab] = useState<string>('all')
  const tabs = [{ id: 'all', label: 'All' }, ...categories.map((c) => ({ id: c.slug, label: c.name }))]
  const pool = tab === 'all' ? products.filter((p) => p.is_featured).slice(0, 8) : products.filter((p) => p.category_slug === tab).slice(0, 8)
  const items = pool.length ? pool : products.slice(0, 8)
  const headingText = typeof introValues?.heading === 'string' && introValues.heading.trim()
    ? introValues.heading.trim()
    : 'Manuals and labels, made to your specification'
  const bodyText = typeof introValues?.body === 'string' && introValues.body.trim()
    ? introValues.body.trim()
    : 'Choose a category to explore our live catalog. Every item is printed to your size, material and artwork.'
  const headingStyle = siteTypographyStyle(introStyles, 'heading')
  const bodyStyle = siteTypographyStyle(introStyles, 'body')

  return (
    <section id="home-product-categories" className="py-16 lg:py-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Products"
              title={headingText}
              description={bodyText}
              headingStyle={headingStyle}
              bodyStyle={bodyStyle}
              headingTypoId="home.products_intro.heading"
              bodyTypoId="home.products_intro.body"
            />
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product categories">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => setTab(t.id)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                    tab === t.id
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-white text-slate-700 hover:border-primary hover:text-primary',
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
        <div role="tabpanel" className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 4) * 70}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/products" className="inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-hover">
            See the full catalog ({products.length} products) <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
