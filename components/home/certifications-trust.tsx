import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { CertificateShowcase } from '@/components/site/certificate-showcase'
import { SectionHeading } from '@/components/site/section-heading'

export function CertificationsTrust() {
  return (
    <section id="home-certifications-trust" className="py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Certifications" title="Credentials you can review one by one" description="Select any certificate to enlarge it." />
        <div className="mt-10">
          <CertificateShowcase />
        </div>
        <Link href="/certifications" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:text-primary-hover">
          View all certifications <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}
