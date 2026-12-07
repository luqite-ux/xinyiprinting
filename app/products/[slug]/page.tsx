import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LightboxGallery } from '@/components/site/lightbox-gallery'
import { PageHero } from '@/components/site/page-hero'
import { ProductCard } from '@/components/site/product-card'
import { RfqForm } from '@/components/site/rfq-form'
import { getProductBySlug, getProducts } from '@/lib/supabase-data'
import { clampSeoText } from '@/lib/seo-host-guard'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = await getProductBySlug(slug)
  if (!p) return {}
  return {
    title: p.name,
    description: clampSeoText(p.summary, 152),
    alternates: { canonical: `/products/${slug}` },
    openGraph: { title: p.name, description: clampSeoText(p.summary, 152), images: [p.image_url] },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [product, allProducts] = await Promise.all([getProductBySlug(slug), getProducts()])
  if (!product) notFound()

  const allImages = product.gallery_images.length ? product.gallery_images : [product.image_url]
  // VIS-PRODUCT-MULTI-IMAGE-LAYOUT: top hero shows up to 3 primary images + click-to-zoom lightbox; remaining detail photos render below
  const topGallery = allImages.slice(0, 3).map((src, i) => ({
    src,
    alt: `${product.name} — primary view ${i + 1}`,
  }))
  const detailGallery = allImages.slice(3).map((src, i) => ({
    src,
    alt: `${product.name} — detail view ${i + 4}`,
  }))

  const related = allProducts
    .filter((p) => p.category_slug === product.category_slug && p.slug !== product.slug)
    .slice(0, 3)

  const specRows = Object.entries(product.specs)

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.model,
    description: product.overview || product.summary,
    image: allImages,
    category: product.category,
    brand: { '@type': 'Brand', name: 'Xinyi Printing' },
    manufacturer: { '@type': 'Organization', name: 'Hefei Xinyi Printing Co., Ltd.' },
    additionalProperty: specRows.map(([name, value]) => ({
      '@type': 'PropertyValue',
      name,
      value,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <PageHero
        title={product.name}
        description={product.summary}
        crumbs={[{ label: 'Products', href: '/products' }, { label: product.name }]}
      />
      <section className="py-12 lg:py-16">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <LightboxGallery items={topGallery} layout="feature" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {product.category} · Model {product.model}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{product.overview}</p>

            <h2 className="mt-6 font-display text-2xl font-bold">Specifications</h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border">
              <table className="w-full text-left text-sm">
                <tbody>
                  {specRows.map(([k, v]) => (
                    <tr key={k} className="border-b border-border last:border-0 even:bg-muted">
                      <th scope="row" className="w-2/5 px-4 py-3 align-top font-semibold text-foreground">
                        {k}
                      </th>
                      <td className="px-4 py-3 text-muted-foreground">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {product.rohs && (
              <p className="mt-4 flex items-start gap-2 rounded-lg bg-secondary p-4 text-sm text-muted-foreground">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                Coated paper sticker construction (80 g face paper, 60 g glassine liner, hot-melt adhesive) is covered by RoHS attestation TRCN-24179HXP01.
              </p>
            )}

            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl bg-ink p-6 text-ink-foreground">
              <h3 className="font-display text-xl font-bold">Request a quote for {product.name}</h3>
              <p className="mt-1 text-sm text-slate-300">
                Share your size, material stock, format and quantity for direct factory pricing and sampling.
              </p>
              <Button asChild size="lg" className="mt-4 bg-primary text-primary-foreground hover:bg-primary-hover">
                <a href="#product-rfq">
                  Jump to Inquiry Form <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {detailGallery.length > 0 && (
        <section className="bg-muted py-12 lg:py-16">
          <div className="container-x">
            <h2 className="font-display text-2xl font-bold">Sample &amp; Detail Gallery ({detailGallery.length} views)</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Click any sample photograph to inspect print sharpness, die-cut edges, liner peel and roll/sheet presentation.
            </p>
            <LightboxGallery items={detailGallery} className="mt-6" />
          </div>
        </section>
      )}

      <section id="product-rfq" className="py-12 lg:py-16">
        <div className="container-x mx-auto max-w-3xl">
          <RfqForm defaultProduct={product.slug} products={allProducts} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-muted py-12 lg:py-16">
          <div className="container-x">
            <h2 className="font-display text-2xl font-bold">Related Products</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
