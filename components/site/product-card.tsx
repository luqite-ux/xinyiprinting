import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { DbProduct } from '@/lib/supabase-data'

export function ProductCard({ product }: { product: DbProduct }) {
  const size = product.specs['Size Range'] || product.specs['Format'] || 'Custom up to 285 × 285 mm'
  const material = product.specs['Material Options'] || product.specs['Binding'] || product.specs['Printing'] || 'Custom stock'
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={product.image_url}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-medium text-white">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold leading-snug text-foreground">{product.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
        <dl className="mt-4 space-y-1.5 text-xs">
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 font-semibold text-foreground">Size</dt>
            <dd className="line-clamp-1 text-muted-foreground">{size}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 font-semibold text-foreground">Material</dt>
            <dd className="line-clamp-1 text-muted-foreground">{material}</dd>
          </div>
        </dl>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
          View Specifications
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
