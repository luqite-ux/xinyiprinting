import type { Metadata } from 'next'
import { CertificateShowcase, PatentShowcase } from '@/components/site/certificate-showcase'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  alternates: { canonical: '/certifications' },
  title: 'Certifications & Utility Model Patents',
  description: 'High-Tech Enterprise Certificate, RoHS attestation, printing business license, business license and 10 CNIPA utility model patents.',
}

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        title="Certifications & Patents"
        description="Each corporate credential and CNIPA utility model patent is presented individually. Select any certificate to inspect the full scan."
        crumbs={[{ label: 'Certifications' }]}
      />
      <section className="py-12 lg:py-16">
        <div className="container-x">
          <CertificateShowcase detailed />
        </div>
      </section>
      <section id="patents" className="border-t border-border bg-muted/40 py-12 lg:py-16">
        <div className="container-x">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Intellectual Property · 10 Granted Patents
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              CNIPA Utility Model Patent Certificates
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              In-house R&amp;D patents granted to Hefei Xinyi Printing Co., Ltd. across flatbed printing, ink drying, adhesive binding, paper gluing, creasing, hot foil stamping and lamination equipment.
            </p>
          </div>
          <PatentShowcase />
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
