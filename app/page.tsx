import { HeroCarousel } from '@/components/home/hero-carousel'
import { KpiMetrics } from '@/components/home/kpi-metrics'
import { ProductCategories } from '@/components/home/product-categories'
import { WhyUsBento } from '@/components/home/why-us-bento'
import { IndustryCases } from '@/components/home/industry-cases'
import { FactoryEquipment } from '@/components/home/factory-equipment'
import { CertificationsTrust } from '@/components/home/certifications-trust'
import { OemProcess } from '@/components/home/oem-process'
import { BuyerFaq } from '@/components/home/buyer-faq'
import { RfqSection } from '@/components/site/rfq-section'
import { getCategories, getProducts, getTenantSettings } from '@/lib/supabase-data'
import { getPageModule, getSiteContent } from '@/lib/site-content/site-content'

export const revalidate = 60

export default async function HomePage() {
  const [products, categories, settings, snapshot] = await Promise.all([
    getProducts(),
    getCategories(),
    getTenantSettings(),
    getSiteContent('en'),
  ])

  const heroModule = getPageModule(snapshot, '/', 'hero')
  const productsIntroModule = getPageModule(snapshot, '/', 'products_intro')

  return (
    <div {...(snapshot?.version ? { 'data-hq-content-version': snapshot.version } : {})}>
      <HeroCarousel heroValues={heroModule?.values} heroStyles={heroModule?.styles} />
      <KpiMetrics />
      <ProductCategories
        products={products}
        categories={categories}
        introValues={productsIntroModule?.values}
        introStyles={productsIntroModule?.styles}
      />
      <WhyUsBento />
      <IndustryCases products={products} />
      <FactoryEquipment />
      <CertificationsTrust />
      <OemProcess />
      <BuyerFaq />
      <RfqSection id="home-rfq-contact" products={products} settings={settings} />
    </div>
  )
}
