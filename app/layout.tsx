import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { Geist, Archivo } from 'next/font/google'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { getTenantSettings, TENANT_ID } from '@/lib/supabase-data'
import { buildHostAwareRobotsMetadata, clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import { getPageModule, getSiteContent, isPreviewSessionActive, siteContentMetadata } from '@/lib/site-content/site-content'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['400', '500', '600', '700', '800'],
})

export async function generateMetadata(): Promise<Metadata> {
  const [settings, h, scMeta] = await Promise.all([
    getTenantSettings(),
    headers(),
    siteContentMetadata('/', 'en'),
  ])
  const requestHost = h.get('x-forwarded-host') || h.get('host')
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || settings.domain)
  const siteUrl = `https://${canonicalHost || requestHost || 'xinyiprinting.vercel.app'}`
  const robots = scMeta.robots || buildHostAwareRobotsMetadata({ requestHost, canonicalHost })
  const titleDefault = scMeta.title || settings.siteTitle
  const description = clampSeoText(scMeta.description || settings.siteDescription, 152)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: titleDefault,
      template: `%s | ${settings.brandName}`,
    },
    description,
    robots,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.png', type: 'image/png', sizes: '64x64' },
      ],
      apple: '/apple-icon.png',
    },
    openGraph: {
      type: 'website',
      siteName: settings.brandName,
      title: titleDefault,
      description,
      images: [settings.bannerUrls[0]],
    },
  }
}

export const viewport: Viewport = {
  themeColor: '#C81E2B',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [settings, snapshot, previewActive] = await Promise.all([
    getTenantSettings(),
    getSiteContent('en'),
    isPreviewSessionActive(),
  ])
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || settings.domain)
  const siteUrl = `https://${canonicalHost || 'xinyiprinting.vercel.app'}`

  const navModule = getPageModule(snapshot, '/', 'navigation')
  const rawNavItems = Array.isArray(navModule?.values?.items)
    ? (navModule.values.items as Array<{ label?: unknown; href?: unknown }>)
        .filter((it) => typeof it?.label === 'string' && typeof it?.href === 'string' && it.label.trim() && it.href.trim())
        .map((it) => ({ label: String(it.label), href: String(it.href) }))
    : undefined

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.legalName,
    alternateName: settings.brandName,
    url: siteUrl,
    logo: settings.logoUrl,
    foundingDate: '2006-07-05',
    telephone: settings.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address,
      addressLocality: 'Hefei',
      addressRegion: 'Anhui',
      addressCountry: 'CN',
    },
  }

  return (
    <html lang="en" className={`${geist.variable} ${archivo.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {previewActive && (
          <div className="bg-amber-500 text-slate-950 text-sm px-4 py-2 flex items-center justify-between gap-4">
            <span className="font-medium">Draft Preview Mode — Changes shown here are not yet published.</span>
            <form action="/api/site-content/exit-preview" method="POST">
              <button type="submit" className="rounded bg-slate-950 px-3 py-1 text-xs font-semibold text-white hover:bg-slate-800">
                Exit Preview
              </button>
            </form>
          </div>
        )}
        <Header navItems={rawNavItems} navStyles={navModule?.styles} />
        <main>{children}</main>
        <Footer />
        {!previewActive && <script src={`/api/public/analytics.js?tenantId=${TENANT_ID}`} async />}
      </body>
    </html>
  )
}
