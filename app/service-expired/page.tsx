import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Service Temporarily Unavailable',
  robots: { index: false, follow: false },
}

export default function ServiceExpiredPage() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-foreground">Service Temporarily Unavailable</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        This website is currently undergoing scheduled account maintenance. Please contact the site administrator for assistance.
      </p>
    </section>
  )
}
