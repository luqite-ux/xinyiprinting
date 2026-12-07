import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { getArticleBySlug } from '@/lib/supabase-data'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: article.title,
    description: article.summary || article.title,
    alternates: { canonical: `/news/${slug}` },
  }
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <>
      <PageHero
        title={article.title}
        description={article.summary}
        crumbs={[{ label: 'News', href: '/news' }, { label: article.title }]}
      />
      <article className="py-12 lg:py-16">
        <div className="container-x mx-auto max-w-3xl">
          {article.featured_image && (
            <img src={article.featured_image} alt={article.title} className="mb-8 aspect-[16/9] w-full rounded-xl object-cover" />
          )}
          <div className="prose prose-slate max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />
          <div className="mt-10 border-t border-border pt-6">
            <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover">
              <ArrowLeft className="size-4" /> Back to News
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
