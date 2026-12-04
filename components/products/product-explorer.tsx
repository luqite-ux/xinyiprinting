'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { ProductCard } from '@/components/site/product-card'
import type { DbCategory, DbProduct } from '@/lib/supabase-data'
import { cn } from '@/lib/utils'

export function ProductExplorer({
  products,
  categories,
}: {
  products: DbProduct[]
  categories: DbCategory[]
}) {
  const [filter, setFilter] = useState<string>('all')
  const [query, setQuery] = useState('')

  const filters = useMemo(
    () => [{ id: 'all', label: 'All Products' }, ...categories.map((c) => ({ id: c.slug, label: c.name }))],
    [categories],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const catMatch = filter === 'all' || p.category_slug === filter
      const hay = `${p.name} ${p.summary} ${p.category} ${Object.values(p.specs).join(' ')}`.toLowerCase()
      return catMatch && (!q || hay.includes(q))
    })
  }, [products, filter, query])

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                filter === f.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-white text-slate-700 hover:border-primary hover:text-primary',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or materials"
            aria-label="Search products"
            className="pl-9"
          />
        </div>
      </div>
      <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
        Showing {results.length} {results.length === 1 ? 'product' : 'products'}
      </p>
      <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
      {results.length === 0 && (
        <p className="mt-10 text-center text-muted-foreground">No products match your search.</p>
      )}
    </div>
  )
}
