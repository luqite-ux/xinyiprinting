import type { Metadata, Viewport } from 'next'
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
  const [settings, scMeta] = await Promise.all([
    getTenantSettings(),
    siteContentMetadata('/', 'en'),
  ])
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || settings.domain)
  const siteUrl = `https://${canonicalHost || 'xinyicustomlabels.com'}`
  const robots = scMeta.robots || buildHostAwareRobotsMetadata({ requestHost: canonicalHost || 'xinyicustomlabels.com', canonicalHost })
  const rawTitle = scMeta.title || settings.siteTitle
  const titleDefault = rawTitle.length > 65 ? 'Xinyi Printing | Custom Instruction Manuals & Labels' : rawTitle
  const description = clampSeoText(scMeta.description || settings.siteDescription, 152)

  return {
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: '/',
    },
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
  const siteUrl = `https://${canonicalHost || 'xinyicustomlabels.com'}`

  const navModule = getPageModule(snapshot, '/', 'navigation')
  const rawNavItems = Array.isArray(navModule?.values?.items)
    ? (navModule.values.items as Array<{ id?: unknown; label?: unknown; href?: unknown }>)
        .filter((it) => typeof it?.label === 'string' && typeof it?.href === 'string' && it.label.trim() && it.href.trim())
        .map((it) => ({ id: typeof it.id === 'string' ? it.id : undefined, label: String(it.label), href: String(it.href) }))
    : undefined

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: settings.legalName,
    alternateName: settings.brandName,
    url: siteUrl,
    logo: settings.logoUrl,
    email: settings.email || 'info@xinyicustomlabels.com',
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

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: settings.brandName,
    publisher: { '@id': `${siteUrl}/#organization` },
  }

  return (
    <html lang="en" className={`${geist.variable} ${archivo.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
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
        <Footer email={settings.email} />
        {!previewActive && <script src={`/api/public/analytics.js?tenantId=${TENANT_ID}`} async />}
      </body>
    </html>
  )
}
