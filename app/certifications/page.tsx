import type { Metadata } from 'next'
import { CertificateShowcase } from '@/components/site/certificate-showcase'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  alternates: { canonical: '/certifications' },
  title: 'Certifications',
  description: 'High-Tech Enterprise Certificate, RoHS attestation, printing business license and business license.',
}

export default function CertificationsPage() {
  return (
    <>
      <PageHero title="Certifications" description="Each credential is shown separately. Select a certificate to enlarge it." crumbs={[{ label: 'Certifications' }]} />
      <section className="py-12 lg:py-16">
        <div className="container-x">
          <CertificateShowcase detailed />
        </div>
      </section>
      <section className="bg-muted py-12 lg:py-16">
        <div className="container-x max-w-3xl">
          <h2 className="font-display text-2xl font-bold">RoHS technical summary</h2>
          <table className="mt-6 w-full overflow-hidden rounded-xl border border-border bg-card text-left text-sm">
            <tbody>
              {[
                ['Document', 'RoHS Attestation of Compliance'],
                ['Report number', 'TRCN-24179HXP01'],
                ['Tested construction', '80 g coated paper sticker'],
                ['Applies to', 'Self-adhesive label products built on this construction'],
                ['Supporting documents', 'Test reports and certificate of origin available on request'],
              ].map(([k, v]) => (
                <tr key={k} className="border-b border-border last:border-0">
                  <th scope="row" className="w-2/5 px-4 py-3 font-semibold">{k}</th>
                  <td className="px-4 py-3 text-muted-foreground">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
