import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type Props = {
  title: string
  description?: string
  crumbs?: { label: string; href?: string }[]
}

export function PageHero({ title, description, crumbs = [] }: Props) {
  return (
    <section className="border-b border-border bg-muted">
      <div className="container-x py-12 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-primary">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="size-3.5" aria-hidden="true" />
              {c.href ? (
                <Link href={c.href} className="hover:text-primary">{c.label}</Link>
              ) : (
                <span aria-current="page" className="text-foreground">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance text-foreground sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>
        )}
      </div>
    </section>
  )
}
