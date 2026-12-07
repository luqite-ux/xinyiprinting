import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { RfqSection } from '@/components/site/rfq-section'
import { getProducts, getTenantSettings } from '@/lib/supabase-data'

export const revalidate = 60

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact & Request a Quote',
  description: 'Send your custom manual or self-adhesive label specifications to Hefei Xinyi Printing Co., Ltd.',
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>
}) {
  const [{ product }, products, settings] = await Promise.all([
    searchParams,
    getProducts(),
    getTenantSettings(),
  ])

  return (
    <>
      <PageHero
        title="Contact & Request a Quote"
        description="Direct factory quoting from Hefei Xinyi Printing Co., Ltd. Send your dimensions, materials and quantity."
        crumbs={[{ label: 'Contact' }]}
      />
      <RfqSection id="contact-rfq" defaultProduct={product || ''} withHeading={false} products={products} settings={settings} />
    </>
  )
}
