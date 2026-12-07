import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Newspaper } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { PageHero } from '@/components/site/page-hero'
import { getArticles } from '@/lib/supabase-data'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/news' },
  title: 'News',
  description: 'Factory updates and printing announcements from Hefei Xinyi Printing Co., Ltd.',
}

export default async function NewsPage() {
  const articles = await getArticles()

  return (
    <>
      <PageHero title="News" description="Factory updates and technical announcements from Xinyi Printing." crumbs={[{ label: 'News' }]} />
      <section className="py-16 lg:py-24">
        <div className="container-x">
          {articles.length === 0 ? (
            <Empty className="border border-dashed border-border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Newspaper />
                </EmptyMedia>
                <EmptyTitle>No news published yet</EmptyTitle>
                <EmptyDescription>
                  Factory updates will appear here once published. In the meantime, send us your project specifications.
                </EmptyDescription>
              </EmptyHeader>
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-hover">
                <Link href="/contact">Request a Quote</Link>
              </Button>
            </Empty>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((a) => (
                <article key={a.id} className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  {a.featured_image && (
                    <div className="aspect-[16/10] overflow-hidden bg-secondary">
                      <img src={a.featured_image} alt={a.title} loading="lazy" className="size-full object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    {a.published_at && (
                      <time className="text-xs font-medium text-muted-foreground">
                        {new Date(a.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                      </time>
                    )}
                    <h2 className="mt-2 line-clamp-2 font-display text-xl font-bold text-foreground">{a.title}</h2>
                    {a.summary && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{a.summary}</p>}
                    <Link href={`/news/${a.slug}`} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary hover:text-primary-hover">
                      Read article <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
