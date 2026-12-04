import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Inquiry Received',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <section className="container-x flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
      <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        Thank you for your inquiry
      </h1>
      <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">
        Your quotation request has been received by Hefei Xinyi Printing Co., Ltd. Our team will review your specifications and follow up with pricing and sample options.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary-hover">
          <Link href="/products">
            Browse Products <ArrowRight className="size-4" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Return Home</Link>
        </Button>
      </div>
    </section>
  )
}
