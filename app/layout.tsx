import type { Metadata, Viewport } from 'next'
import { headers } from 'next/headers'
import { Geist, Archivo } from 'next/font/google'
import { Header } from '@/components/site/header'
import { Footer } from '@/components/site/footer'
import { getTenantSettings, TENANT_ID } from '@/lib/supabase-data'
import { buildHostAwareRobotsMetadata, clampSeoText, resolveCanonicalFormalHost } from '@/lib/seo-host-guard'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  weight: ['600', '700', '800'],
})

export async function generateMetadata(): Promise<Metadata> {
  const [settings, h] = await Promise.all([getTenantSettings(), headers()])
  const requestHost = h.get('x-forwarded-host') || h.get('host')
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || settings.domain)
  const siteUrl = `https://${canonicalHost || requestHost || 'xinyiprinting.vercel.app'}`
  const robots = buildHostAwareRobotsMetadata({ requestHost, canonicalHost })
  const description = clampSeoText(settings.siteDescription, 152)

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.siteTitle,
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
      title: settings.siteTitle,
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
  const settings = await getTenantSettings()
  const canonicalHost = resolveCanonicalFormalHost(process.env.NEXT_PUBLIC_SITE_URL || process.env.FORMAL_DOMAIN || settings.domain)
  const siteUrl = `https://${canonicalHost || 'xinyiprinting.vercel.app'}`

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
        <Header />
        <main>{children}</main>
        <Footer />
        <script src={`/api/public/analytics.js?tenantId=${TENANT_ID}`} async />
      </body>
    </html>
  )
}
