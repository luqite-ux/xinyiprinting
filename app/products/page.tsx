import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ProductExplorer } from '@/components/products/product-explorer'
import { getCategories, getProducts } from '@/lib/supabase-data'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/products' },
  title: 'Products',
  description: 'Custom instruction manuals, package leaflets and self-adhesive labels up to 285 × 285 mm from Hefei Xinyi Printing.',
}

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()])
  return (
    <>
      <PageHero
        title="Products"
        description={`Browse all ${products.length} custom manual and self-adhesive label lines printed to your size, material and artwork.`}
        crumbs={[{ label: 'Products' }]}
      />
      <section className="py-12 lg:py-16">
        <div className="container-x">
          <ProductExplorer products={products} categories={categories} />
        </div>
      </section>
    </>
  )
}
